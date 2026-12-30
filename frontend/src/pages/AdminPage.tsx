import { useEffect, useState, type FormEvent } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  Database,
  Eye,
  EyeOff,
  FolderKanban,
  HelpCircle,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Settings,
  Sparkles,
  Tag,
  Trash2,
  Upload,
} from 'lucide-react';
import { adminEmail, auth, isFirebaseConfigured } from '../lib/firebase';
import {
  deleteFaq,
  deletePricingPlan,
  deleteProject,
  deleteTestimonial,
  reorderProjects,
  saveFaq,
  savePricingPlan,
  saveProject,
  saveSiteConfig,
  saveTestimonial,
  seedDatabaseWithDefaults,
  uploadProjectImage,
} from '../services/contentService';
import { useContent } from '../context/ContentContext';
import type {
  FaqItem,
  PricingPlan,
  ProjectCategory,
  ProjectItem,
  SiteConfig,
  TestimonialItem,
} from '../data/types';

type Tab = 'projects' | 'pricing' | 'testimonials' | 'faqs' | 'settings';

const inputClass =
  'w-full rounded-lg bg-excalix-bg border border-white/15 px-3.5 py-2.5 text-sm text-excalix-white placeholder:text-excalix-muted/50 focus:outline-none focus:border-excalix-purple transition-colors';

const labelClass = 'block text-xs font-semibold text-excalix-muted mb-1.5';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const AdminPage = () => {
  const {
    siteConfig,
    projects,
    pricing,
    testimonials,
    faqs,
    source,
    refreshContent,
  } = useContent();

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<Tab>('projects');
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Estados de edición
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [projectImpactText, setProjectImpactText] = useState('');
  const [projectTechText, setProjectTechText] = useState('');
  const [editingPlan, setEditingPlan] = useState<PricingPlan | null>(null);
  const [planFeaturesText, setPlanFeaturesText] = useState('');
  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);
  const [configDraft, setConfigDraft] = useState<SiteConfig>(siteConfig);

  useEffect(() => {
    setConfigDraft(siteConfig);
  }, [siteConfig]);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;
    const authInstance = auth;
    const unsubscribe = onAuthStateChanged(authInstance, (currentUser) => {
      if (
        currentUser &&
        adminEmail &&
        currentUser.email?.toLowerCase() !== adminEmail
      ) {
        signOut(authInstance);
        setUser(null);
        setAuthError('Este correo no está autorizado como administrador.');
      } else {
        setUser(currentUser);
      }
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const flash = (type: 'ok' | 'err', text: string) => {
    setStatusMessage({ type, text });
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setAuthError('');
    setLoggingIn(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      if (adminEmail && cred.user.email?.toLowerCase() !== adminEmail) {
        await signOut(auth);
        setAuthError('Este correo no está autorizado como administrador.');
      }
    } catch {
      setAuthError('Credenciales inválidas o usuario no registrado en Firebase Auth.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  // --- Pantalla si Firebase aún no está configurado ---
  if (!isFirebaseConfigured) {
    return (
      <div className="min-h-screen bg-excalix-bg text-excalix-white flex items-center justify-center p-6">
        <div className="w-full max-w-2xl rounded-2xl bg-excalix-dark border border-white/10 p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-excalix-purple/20 border border-excalix-purple/40 flex items-center justify-center text-excalix-purple">
              <Database size={20} />
            </div>
            <div>
              <h1 className="font-['Space_Grotesk'] text-2xl font-bold">
                Panel Admin — Excalix Code
              </h1>
              <p className="text-xs text-excalix-muted">Firebase aún no está conectado</p>
            </div>
          </div>

          <p className="text-sm text-excalix-muted leading-relaxed mb-5">
            La web pública funciona con los datos locales de respaldo en <code className="text-excalix-white">frontend/src/data/</code>. Para habilitar la edición desde <code className="text-excalix-white">/admin</code>:
          </p>

          <ol className="space-y-2.5 text-sm text-excalix-white/85 list-decimal pl-5 mb-6">
            <li>
              Crea un proyecto en Firebase Console y activa <strong>Authentication</strong> (Correo/contraseña), <strong>Firestore Database</strong> en <code className="text-excalix-success-light">southamerica-west1</code> (Santiago, Chile) y <strong>Storage</strong>.
            </li>
            <li>
              Copia <code className="text-excalix-white">frontend/.env.example</code> a <code className="text-excalix-white">frontend/.env</code> y pega tus claves <code className="text-excalix-white">VITE_FIREBASE_*</code> y <code className="text-excalix-white">VITE_ADMIN_EMAIL</code>.
            </li>
            <li>
              Sigue las reglas de seguridad detalladas en <code className="text-excalix-white">frontend/FIREBASE_SETUP.md</code> y reinicia el servidor.
            </li>
          </ol>

          <a
            href="/"
            className="inline-flex items-center gap-2 bg-excalix-white text-excalix-bg font-bold text-sm px-5 py-2.5 rounded-lg hover:scale-[1.02] transition-transform"
          >
            <ArrowLeft size={16} />
            Volver a la web
          </a>
        </div>
      </div>
    );
  }

  // --- Cargando sesión ---
  if (!authReady) {
    return (
      <div className="min-h-screen bg-excalix-bg text-excalix-white flex items-center justify-center">
        <p className="text-sm text-excalix-muted">Verificando sesión...</p>
      </div>
    );
  }

  // --- Login ---
  if (!user) {
    return (
      <div className="min-h-screen bg-excalix-bg text-excalix-white flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl bg-excalix-dark border border-white/10 p-8 shadow-2xl">
          <div className="mb-6">
            <p className="font-['Space_Grotesk'] text-xl font-black tracking-wider mb-1">
              EXCALIX <span className="text-excalix-purple">ADMIN</span>
            </p>
            <p className="text-sm text-excalix-muted">
              Inicia sesión para editar proyectos, precios, testimonios y configuración.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className={labelClass} htmlFor="admin-email">
                Correo electrónico
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="tu-correo@dominio.com"
              />
            </div>

            <div>
              <label className={labelClass} htmlFor="admin-password">
                Contraseña
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                placeholder="••••••••"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-excalix-white text-excalix-bg font-bold text-sm py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
            >
              {loggingIn ? 'Ingresando...' : 'Ingresar al panel'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <a href="/" className="text-xs text-excalix-muted hover:text-excalix-white">
              ← Volver a la web pública
            </a>
          </div>
        </div>
      </div>
    );
  }

  // --- Helpers CRUD Proyectos ---
  const openNewProject = () => {
    setEditingProject({
      id: `proyecto-${Date.now()}`,
      order: projects.length + 1,
      visible: true,
      featuredInHero: true,
      title: '',
      category: '',
      categoryType: 'sistema',
      challenge: '',
      solution: '',
      impact: [],
      tech: [],
      gradient: 'from-excalix-purple to-excalix-orange',
      link: 'https://',
      displayUrl: '',
      desktopImage: '',
      mobileImage: '',
    });
    setProjectImpactText('');
    setProjectTechText('');
  };

  const openEditProject = (project: ProjectItem) => {
    setEditingProject({ ...project });
    setProjectImpactText(project.impact.join('\n'));
    setProjectTechText(project.tech.join(', '));
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    setBusy(true);
    try {
      const cleanId = slugify(editingProject.title) || editingProject.id;
      const payload: ProjectItem = {
        ...editingProject,
        id: editingProject.id.startsWith('proyecto-') ? cleanId : editingProject.id,
        impact: projectImpactText
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
        tech: projectTechText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        displayUrl:
          editingProject.displayUrl.trim() ||
          editingProject.link.replace(/^https?:\/\//, '').replace(/\/$/, ''),
      };
      await saveProject(payload);
      await refreshContent();
      setEditingProject(null);
      flash('ok', 'Proyecto guardado correctamente.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error al guardar proyecto.');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadImage = async (variant: 'desktop' | 'mobile', file?: File) => {
    if (!file || !editingProject) return;
    setBusy(true);
    try {
      const url = await uploadProjectImage(editingProject.id, variant, file);
      setEditingProject((prev) =>
        prev
          ? {
              ...prev,
              desktopImage: variant === 'desktop' ? url : prev.desktopImage,
              mobileImage: variant === 'mobile' ? url : prev.mobileImage,
            }
          : prev
      );
      flash('ok', `Captura ${variant === 'desktop' ? 'PC' : 'Móvil'} subida a Storage.`);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error al subir imagen.');
    } finally {
      setBusy(false);
    }
  };

  const moveProject = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const temp = copy[index];
    copy[index] = copy[target];
    copy[target] = temp;
    setBusy(true);
    try {
      await reorderProjects(copy);
      await refreshContent();
      flash('ok', 'Orden de proyectos actualizado.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error al reordenar.');
    } finally {
      setBusy(false);
    }
  };

  const toggleProjectFlag = async (
    project: ProjectItem,
    field: 'visible' | 'featuredInHero'
  ) => {
    setBusy(true);
    try {
      await saveProject({ ...project, [field]: !project[field] });
      await refreshContent();
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error al actualizar proyecto.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    if (!window.confirm('¿Eliminar este proyecto permanentemente?')) return;
    setBusy(true);
    try {
      await deleteProject(projectId);
      await refreshContent();
      flash('ok', 'Proyecto eliminado.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error al eliminar.');
    } finally {
      setBusy(false);
    }
  };

  // --- Helpers CRUD Planes ---
  const openNewPlan = () => {
    setEditingPlan({
      id: `plan-${Date.now()}`,
      order: pricing.length + 1,
      visible: true,
      name: '',
      tagline: '',
      deliveryTime: '',
      priceLabel: 'Desde',
      priceFrom: '$',
      priceNote: 'CLP · pago único',
      highlighted: false,
      badge: '',
      features: [],
      whatsappMessage: '',
    });
    setPlanFeaturesText('');
  };

  const openEditPlan = (plan: PricingPlan) => {
    setEditingPlan({ ...plan });
    setPlanFeaturesText(plan.features.join('\n'));
  };

  const handleSavePlan = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingPlan) return;
    setBusy(true);
    try {
      const payload: PricingPlan = {
        ...editingPlan,
        id: editingPlan.id.startsWith('plan-')
          ? slugify(editingPlan.name) || editingPlan.id
          : editingPlan.id,
        features: planFeaturesText
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
      };
      await savePricingPlan(payload);
      await refreshContent();
      setEditingPlan(null);
      flash('ok', 'Plan guardado correctamente.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error al guardar plan.');
    } finally {
      setBusy(false);
    }
  };

  // --- Helpers CRUD FAQs ---
  const openNewFaq = () => {
    setEditingFaq({
      id: `faq-${Date.now()}`,
      order: faqs.length + 1,
      visible: true,
      question: '',
      answer: '',
    });
  };

  const handleSaveFaq = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingFaq) return;
    setBusy(true);
    try {
      await saveFaq(editingFaq);
      await refreshContent();
      setEditingFaq(null);
      flash('ok', 'Pregunta guardada.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error al guardar pregunta.');
    } finally {
      setBusy(false);
    }
  };

  // --- Helpers CRUD Testimonios ---
  const openNewTestimonial = () => {
    setEditingTestimonial({
      id: `test-${Date.now()}`,
      order: testimonials.length + 1,
      visible: true,
      author: '',
      role: 'Cliente',
      business: '',
      quote: '',
      rating: 5,
      date: '',
      project: '',
    });
  };

  const handleSaveTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial) return;
    setBusy(true);
    try {
      await saveTestimonial(editingTestimonial);
      await refreshContent();
      setEditingTestimonial(null);
      flash('ok', 'Testimonio guardado.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error al guardar testimonio.');
    } finally {
      setBusy(false);
    }
  };

  // --- Guardar config global ---
  const handleSaveConfig = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveSiteConfig(configDraft);
      await refreshContent();
      flash('ok', 'Configuración global guardada.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error al guardar configuración.');
    } finally {
      setBusy(false);
    }
  };

  const handleSeed = async () => {
    if (
      !window.confirm(
        'Esto copiará los proyectos, planes, FAQs y configuración base del código a Firestore. ¿Continuar?'
      )
    ) {
      return;
    }
    setBusy(true);
    try {
      await seedDatabaseWithDefaults();
      await refreshContent();
      flash('ok', 'Datos base cargados correctamente en Firestore.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error al cargar datos base.');
    } finally {
      setBusy(false);
    }
  };

  const tabs: { id: Tab; label: string; icon: typeof FolderKanban }[] = [
    { id: 'projects', label: 'Proyectos', icon: FolderKanban },
    { id: 'pricing', label: 'Precios', icon: Tag },
    { id: 'testimonials', label: 'Reseñas', icon: MessageSquareQuote },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
    { id: 'settings', label: 'Configuración', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-excalix-bg text-excalix-white">
      {/* Topbar */}
      <header className="sticky top-0 z-40 bg-excalix-dark/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-['Space_Grotesk'] text-lg font-black tracking-wider">
              EXCALIX <span className="text-excalix-purple">ADMIN</span>
            </span>
            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                source === 'firebase'
                  ? 'bg-excalix-success/15 text-excalix-success-light border-excalix-success/30'
                  : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
              }`}
            >
              {source === 'firebase' ? 'Firestore activo' : 'Respaldo local'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              className="text-xs font-semibold text-excalix-muted hover:text-excalix-white transition-colors"
            >
              Ver web →
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-excalix-muted hover:text-red-400 border border-white/10 px-3 py-1.5 rounded-lg cursor-pointer"
            >
              <LogOut size={13} />
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Mensaje de estado */}
        {statusMessage && (
          <div
            className={`mb-6 rounded-xl px-4 py-3 text-sm font-medium border flex items-center gap-2 ${
              statusMessage.type === 'ok'
                ? 'bg-excalix-success/10 border-excalix-success/30 text-excalix-success-light'
                : 'bg-red-500/10 border-red-500/30 text-red-300'
            }`}
          >
            {statusMessage.type === 'ok' && <Check size={16} />}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Pestañas */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-excalix-white text-excalix-bg border-excalix-white'
                    : 'bg-excalix-dark text-excalix-muted border-white/10 hover:text-excalix-white'
                }`}
              >
                <Icon size={15} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* === PESTAÑA: PROYECTOS === */}
        {tab === 'projects' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold">
                Proyectos ({projects.length})
              </h2>
              <button
                type="button"
                onClick={openNewProject}
                className="inline-flex items-center gap-1.5 bg-excalix-purple text-white text-sm font-bold px-4 py-2 rounded-lg hover:opacity-90 cursor-pointer"
              >
                <Plus size={16} />
                Nuevo proyecto
              </button>
            </div>

            <div className="space-y-3">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="rounded-xl bg-excalix-dark border border-white/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={project.desktopImage}
                      alt={project.title}
                      className="w-20 h-12 rounded-md object-cover object-top bg-excalix-bg border border-white/10 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-excalix-white truncate">
                        {project.order}. {project.title}
                      </p>
                      <p className="text-xs text-excalix-muted truncate">
                        {project.category} · {project.displayUrl}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={busy || index === 0}
                      onClick={() => moveProject(index, -1)}
                      title="Subir"
                      className="p-2 rounded-lg bg-white/5 border border-white/10 text-excalix-muted hover:text-excalix-white disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={busy || index === projects.length - 1}
                      onClick={() => moveProject(index, 1)}
                      title="Bajar"
                      className="p-2 rounded-lg bg-white/5 border border-white/10 text-excalix-muted hover:text-excalix-white disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleProjectFlag(project, 'featuredInHero')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        project.featuredInHero
                          ? 'bg-excalix-orange/15 text-excalix-orange border-excalix-orange/40'
                          : 'bg-white/5 text-excalix-muted border-white/10'
                      }`}
                    >
                      <Sparkles size={12} />
                      Hero
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleProjectFlag(project, 'visible')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        project.visible
                          ? 'bg-excalix-success/15 text-excalix-success-light border-excalix-success/30'
                          : 'bg-white/5 text-excalix-muted border-white/10'
                      }`}
                    >
                      {project.visible ? <Eye size={12} /> : <EyeOff size={12} />}
                      {project.visible ? 'Visible' : 'Oculto'}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditProject(project)}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs font-semibold hover:border-excalix-purple cursor-pointer"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project.id)}
                      className="p-2 rounded-lg bg-red-500/10 border border-red-500/25 text-red-400 hover:bg-red-500/20 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {editingProject && (
              <form
                onSubmit={handleSaveProject}
                className="rounded-2xl bg-excalix-dark border border-excalix-purple/50 p-6 space-y-4 mt-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-['Space_Grotesk'] text-xl font-bold">
                    {editingProject.title ? `Editar: ${editingProject.title}` : 'Nuevo proyecto'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="text-xs text-excalix-muted hover:text-excalix-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Título</label>
                    <input
                      required
                      value={editingProject.title}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, title: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Categoría (texto visible)</label>
                    <input
                      required
                      value={editingProject.category}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, category: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Tipo de filtro</label>
                    <select
                      value={editingProject.categoryType}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          categoryType: e.target.value as ProjectCategory,
                        })
                      }
                      className={inputClass}
                    >
                      <option value="sistema">Sistema</option>
                      <option value="corporativo">Web Corporativa</option>
                      <option value="app">App</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>URL en vivo</label>
                    <input
                      required
                      value={editingProject.link}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, link: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Captura Desktop (URL o subir)</label>
                    <div className="flex gap-2">
                      <input
                        value={editingProject.desktopImage}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, desktopImage: e.target.value })
                        }
                        className={inputClass}
                        placeholder="/mi-proyecto.webp o URL"
                      />
                      <label className="inline-flex items-center gap-1 px-3 rounded-lg bg-white/5 border border-white/15 text-xs font-semibold cursor-pointer hover:border-excalix-purple shrink-0">
                        <Upload size={13} />
                        Subir
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleUploadImage('desktop', e.target.files?.[0])}
                        />
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Captura Móvil (iPhone Hero)</label>
                    <div className="flex gap-2">
                      <input
                        value={editingProject.mobileImage ?? ''}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, mobileImage: e.target.value })
                        }
                        className={inputClass}
                        placeholder="URL o subir captura vertical"
                      />
                      <label className="inline-flex items-center gap-1 px-3 rounded-lg bg-white/5 border border-white/15 text-xs font-semibold cursor-pointer hover:border-excalix-purple shrink-0">
                        <Upload size={13} />
                        Subir
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleUploadImage('mobile', e.target.files?.[0])}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Reto</label>
                  <textarea
                    rows={2}
                    value={editingProject.challenge}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, challenge: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Solución</label>
                  <textarea
                    rows={2}
                    value={editingProject.solution}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, solution: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Impacto (una línea por punto)</label>
                    <textarea
                      rows={3}
                      value={projectImpactText}
                      onChange={(e) => setProjectImpactText(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Tecnologías (separadas por coma)</label>
                    <textarea
                      rows={3}
                      value={projectTechText}
                      onChange={(e) => setProjectTechText(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-2 bg-excalix-white text-excalix-bg font-bold text-sm px-5 py-2.5 rounded-lg disabled:opacity-50 cursor-pointer"
                  >
                    <Save size={15} />
                    Guardar proyecto
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* === PESTAÑA: PRECIOS === */}
        {tab === 'pricing' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold">
                Planes y Precios ({pricing.length})
              </h2>
              <button
                type="button"
                onClick={openNewPlan}
                className="inline-flex items-center gap-1.5 bg-excalix-purple text-white text-sm font-bold px-4 py-2 rounded-lg cursor-pointer"
              >
                <Plus size={16} />
                Nuevo plan
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pricing.map((plan) => (
                <div
                  key={plan.id}
                  className="rounded-xl bg-excalix-dark border border-white/10 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-['Space_Grotesk'] font-bold text-lg">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-excalix-orange/20 text-excalix-orange">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-2xl font-black text-excalix-purple mb-1">
                      {plan.priceFrom}
                    </p>
                    <p className="text-xs text-excalix-muted">{plan.tagline}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditPlan(plan)}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs font-semibold hover:border-excalix-purple cursor-pointer"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm('¿Eliminar este plan?')) return;
                        setBusy(true);
                        try {
                          await deletePricingPlan(plan.id);
                          await refreshContent();
                          flash('ok', 'Plan eliminado.');
                        } finally {
                          setBusy(false);
                        }
                      }}
                      className="p-2 rounded-lg bg-red-500/10 border border-red-500/25 text-red-400 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {editingPlan && (
              <form
                onSubmit={handleSavePlan}
                className="rounded-2xl bg-excalix-dark border border-excalix-purple/50 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-['Space_Grotesk'] text-xl font-bold">
                    {editingPlan.name ? `Editar: ${editingPlan.name}` : 'Nuevo plan'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingPlan(null)}
                    className="text-xs text-excalix-muted hover:text-excalix-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Nombre</label>
                    <input
                      required
                      value={editingPlan.name}
                      onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Precio desde</label>
                    <input
                      required
                      value={editingPlan.priceFrom}
                      onChange={(e) =>
                        setEditingPlan({ ...editingPlan, priceFrom: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Tiempo de entrega</label>
                    <input
                      value={editingPlan.deliveryTime}
                      onChange={(e) =>
                        setEditingPlan({ ...editingPlan, deliveryTime: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Descripción corta</label>
                    <input
                      value={editingPlan.tagline}
                      onChange={(e) =>
                        setEditingPlan({ ...editingPlan, tagline: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Badge opcional (ej. Más pedida)</label>
                    <input
                      value={editingPlan.badge ?? ''}
                      onChange={(e) => setEditingPlan({ ...editingPlan, badge: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Beneficios (uno por línea)</label>
                  <textarea
                    rows={4}
                    value={planFeaturesText}
                    onChange={(e) => setPlanFeaturesText(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Mensaje prellenado de WhatsApp</label>
                  <input
                    value={editingPlan.whatsappMessage}
                    onChange={(e) =>
                      setEditingPlan({ ...editingPlan, whatsappMessage: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingPlan.highlighted)}
                    onChange={(e) =>
                      setEditingPlan({ ...editingPlan, highlighted: e.target.checked })
                    }
                  />
                  Destacar tarjeta (borde degradado)
                </label>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-2 bg-excalix-white text-excalix-bg font-bold text-sm px-5 py-2.5 rounded-lg disabled:opacity-50 cursor-pointer"
                  >
                    <Save size={15} />
                    Guardar plan
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* === PESTAÑA: TESTIMONIOS === */}
        {tab === 'testimonials' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold">
                Reseñas y Testimonios ({testimonials.length})
              </h2>
              <button
                type="button"
                onClick={openNewTestimonial}
                className="inline-flex items-center gap-1.5 bg-excalix-purple text-white text-sm font-bold px-4 py-2 rounded-lg cursor-pointer"
              >
                <Plus size={16} />
                Nueva reseña
              </button>
            </div>

            {testimonials.length === 0 && !editingTestimonial && (
              <p className="text-sm text-excalix-muted bg-excalix-dark border border-white/10 rounded-xl p-6">
                Aún no hay reseñas cargadas. Mientras tanto la web muestra el bloque de respaldo real. Agrega tus primeras reseñas de clientes aquí.
              </p>
            )}

            <div className="space-y-3">
              {testimonials.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-excalix-dark border border-white/10 p-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm">
                      {item.author} · <span className="text-excalix-muted">{item.business}</span>
                    </p>
                    <p className="text-xs text-excalix-muted truncate mt-1">«{item.quote}»</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingTestimonial({ ...item })}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs font-semibold cursor-pointer"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm('¿Eliminar esta reseña?')) return;
                        setBusy(true);
                        try {
                          await deleteTestimonial(item.id);
                          await refreshContent();
                          flash('ok', 'Reseña eliminada.');
                        } finally {
                          setBusy(false);
                        }
                      }}
                      className="p-2 rounded-lg bg-red-500/10 border border-red-500/25 text-red-400 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {editingTestimonial && (
              <form
                onSubmit={handleSaveTestimonial}
                className="rounded-2xl bg-excalix-dark border border-excalix-purple/50 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-['Space_Grotesk'] text-xl font-bold">Reseña</h3>
                  <button
                    type="button"
                    onClick={() => setEditingTestimonial(null)}
                    className="text-xs text-excalix-muted hover:text-excalix-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Autor</label>
                    <input
                      required
                      value={editingTestimonial.author}
                      onChange={(e) =>
                        setEditingTestimonial({ ...editingTestimonial, author: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Negocio</label>
                    <input
                      required
                      value={editingTestimonial.business}
                      onChange={(e) =>
                        setEditingTestimonial({ ...editingTestimonial, business: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Estrellas (1–5)</label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={editingTestimonial.rating}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          rating: Number(e.target.value),
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Texto de la reseña</label>
                  <textarea
                    required
                    rows={3}
                    value={editingTestimonial.quote}
                    onChange={(e) =>
                      setEditingTestimonial({ ...editingTestimonial, quote: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-2 bg-excalix-white text-excalix-bg font-bold text-sm px-5 py-2.5 rounded-lg disabled:opacity-50 cursor-pointer"
                  >
                    <Save size={15} />
                    Guardar reseña
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* === PESTAÑA: FAQs === */}
        {tab === 'faqs' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold">
                Preguntas frecuentes ({faqs.length})
              </h2>
              <button
                type="button"
                onClick={openNewFaq}
                className="inline-flex items-center gap-1.5 bg-excalix-purple text-white text-sm font-bold px-4 py-2 rounded-lg cursor-pointer"
              >
                <Plus size={16} />
                Nueva pregunta
              </button>
            </div>

            <div className="space-y-3">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="rounded-xl bg-excalix-dark border border-white/10 p-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm">{faq.question}</p>
                    <p className="text-xs text-excalix-muted truncate mt-1">{faq.answer}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingFaq({ ...faq })}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs font-semibold cursor-pointer"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm('¿Eliminar esta pregunta?')) return;
                        setBusy(true);
                        try {
                          await deleteFaq(faq.id);
                          await refreshContent();
                          flash('ok', 'Pregunta eliminada.');
                        } finally {
                          setBusy(false);
                        }
                      }}
                      className="p-2 rounded-lg bg-red-500/10 border border-red-500/25 text-red-400 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {editingFaq && (
              <form
                onSubmit={handleSaveFaq}
                className="rounded-2xl bg-excalix-dark border border-excalix-purple/50 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-['Space_Grotesk'] text-xl font-bold">Pregunta frecuente</h3>
                  <button
                    type="button"
                    onClick={() => setEditingFaq(null)}
                    className="text-xs text-excalix-muted hover:text-excalix-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>

                <div>
                  <label className={labelClass}>Pregunta</label>
                  <input
                    required
                    value={editingFaq.question}
                    onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Respuesta</label>
                  <textarea
                    required
                    rows={3}
                    value={editingFaq.answer}
                    onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-2 bg-excalix-white text-excalix-bg font-bold text-sm px-5 py-2.5 rounded-lg disabled:opacity-50 cursor-pointer"
                  >
                    <Save size={15} />
                    Guardar pregunta
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* === PESTAÑA: CONFIGURACIÓN === */}
        {tab === 'settings' && (
          <div className="space-y-6">
            <form
              onSubmit={handleSaveConfig}
              className="rounded-2xl bg-excalix-dark border border-white/10 p-6 space-y-4"
            >
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold mb-2">
                Configuración global
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Número WhatsApp (con código país)</label>
                  <input
                    value={configDraft.whatsappNumber}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, whatsappNumber: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>WhatsApp visible</label>
                  <input
                    value={configDraft.whatsappDisplay}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, whatsappDisplay: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Ubicación</label>
                  <input
                    value={configDraft.location}
                    onChange={(e) => setConfigDraft({ ...configDraft, location: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Cobertura</label>
                  <input
                    value={configDraft.coverage}
                    onChange={(e) => setConfigDraft({ ...configDraft, coverage: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Gancho Hero</label>
                  <input
                    value={configDraft.heroHook}
                    onChange={(e) => setConfigDraft({ ...configDraft, heroHook: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Modalidad de pago</label>
                  <input
                    value={configDraft.paymentTerms}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, paymentTerms: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Instagram (URL completa)</label>
                  <input
                    value={configDraft.socials.instagram}
                    onChange={(e) =>
                      setConfigDraft({
                        ...configDraft,
                        socials: { ...configDraft.socials, instagram: e.target.value },
                      })
                    }
                    className={inputClass}
                    placeholder="https://instagram.com/tu-cuenta"
                  />
                </div>
                <div>
                  <label className={labelClass}>LinkedIn</label>
                  <input
                    value={configDraft.socials.linkedin}
                    onChange={(e) =>
                      setConfigDraft({
                        ...configDraft,
                        socials: { ...configDraft.socials, linkedin: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Mensaje WhatsApp por defecto</label>
                <textarea
                  rows={2}
                  value={configDraft.defaultWhatsappMessage}
                  onChange={(e) =>
                    setConfigDraft({ ...configDraft, defaultWhatsappMessage: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 bg-excalix-white text-excalix-bg font-bold text-sm px-5 py-2.5 rounded-lg disabled:opacity-50 cursor-pointer"
                >
                  <Save size={15} />
                  Guardar configuración
                </button>
              </div>
            </form>

            <div className="rounded-2xl bg-excalix-dark border border-white/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-['Space_Grotesk'] font-bold text-lg">
                  Carga inicial de datos a Firestore
                </h3>
                <p className="text-xs text-excalix-muted mt-1">
                  Úsalo la primera vez para poblar Firestore con los proyectos, planes y FAQs base que ya están en el código.
                </p>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={handleSeed}
                className="inline-flex items-center gap-2 bg-excalix-purple text-white text-sm font-bold px-4 py-2.5 rounded-lg shrink-0 disabled:opacity-50 cursor-pointer"
              >
                <Database size={15} />
                Cargar datos base
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPage;
