import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, isFirebaseConfigured, storage } from '../lib/firebase';
import { siteConfig as defaultSiteConfig } from '../data/siteConfig';
import { projectsData as defaultProjects } from '../data/projects';
import { pricingPlans as defaultPricing } from '../data/pricing';
import { faqsData as defaultFaqs } from '../data/faqs';
import { testimonialsData as defaultTestimonials } from '../data/testimonials';
import type {
  FaqItem,
  PricingPlan,
  ProjectItem,
  SiteConfig,
  TestimonialItem,
} from '../data/types';

export interface ContentBundle {
  siteConfig: SiteConfig;
  projects: ProjectItem[];
  pricing: PricingPlan[];
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  source: 'local' | 'firebase';
}

export const defaultContentBundle: ContentBundle = {
  siteConfig: defaultSiteConfig,
  projects: defaultProjects,
  pricing: defaultPricing,
  faqs: defaultFaqs,
  testimonials: defaultTestimonials,
  source: 'local',
};

function sortByOrder<T extends { order: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.order - b.order);
}

export async function fetchAllContent(): Promise<ContentBundle> {
  if (!isFirebaseConfigured || !db) {
    return defaultContentBundle;
  }

  try {
    const [configSnap, projectsSnap, pricingSnap, faqsSnap, testimonialsSnap] =
      await Promise.all([
        getDoc(doc(db, 'site', 'config')),
        getDocs(collection(db, 'projects')),
        getDocs(collection(db, 'pricing')),
        getDocs(collection(db, 'faqs')),
        getDocs(collection(db, 'testimonials')),
      ]);

    const hasAnyRemoteData =
      configSnap.exists() ||
      !projectsSnap.empty ||
      !pricingSnap.empty ||
      !faqsSnap.empty ||
      !testimonialsSnap.empty;

    if (!hasAnyRemoteData) {
      return defaultContentBundle;
    }

    const remoteConfig = configSnap.exists()
      ? ({ ...defaultSiteConfig, ...(configSnap.data() as Partial<SiteConfig>) } as SiteConfig)
      : defaultSiteConfig;

    const remoteProjects = projectsSnap.empty
      ? defaultProjects
      : sortByOrder(
          projectsSnap.docs.map((d) => ({ ...(d.data() as ProjectItem), id: d.id }))
        );

    const remotePricing = pricingSnap.empty
      ? defaultPricing
      : sortByOrder(
          pricingSnap.docs.map((d) => ({ ...(d.data() as PricingPlan), id: d.id }))
        );

    const remoteFaqs = faqsSnap.empty
      ? defaultFaqs
      : sortByOrder(faqsSnap.docs.map((d) => ({ ...(d.data() as FaqItem), id: d.id })));

    const remoteTestimonials = testimonialsSnap.empty
      ? defaultTestimonials
      : sortByOrder(
          testimonialsSnap.docs.map((d) => ({ ...(d.data() as TestimonialItem), id: d.id }))
        );

    return {
      siteConfig: remoteConfig,
      projects: remoteProjects,
      pricing: remotePricing,
      faqs: remoteFaqs,
      testimonials: remoteTestimonials,
      source: 'firebase',
    };
  } catch (error) {
    console.warn('No se pudo cargar Firestore, usando respaldo local:', error);
    return defaultContentBundle;
  }
}

function assertDb() {
  if (!db) {
    throw new Error('Firebase Firestore no está configurado.');
  }
  return db;
}

export async function saveSiteConfig(config: SiteConfig): Promise<void> {
  const firestore = assertDb();
  await setDoc(doc(firestore, 'site', 'config'), config);
}

export async function saveProject(project: ProjectItem): Promise<void> {
  const firestore = assertDb();
  await setDoc(doc(firestore, 'projects', project.id), project);
}

export async function deleteProject(projectId: string): Promise<void> {
  const firestore = assertDb();
  await deleteDoc(doc(firestore, 'projects', projectId));
}

export async function reorderProjects(projects: ProjectItem[]): Promise<void> {
  const firestore = assertDb();
  const batch = writeBatch(firestore);
  projects.forEach((project, idx) => {
    batch.set(doc(firestore, 'projects', project.id), { ...project, order: idx + 1 });
  });
  await batch.commit();
}

export async function savePricingPlan(plan: PricingPlan): Promise<void> {
  const firestore = assertDb();
  await setDoc(doc(firestore, 'pricing', plan.id), plan);
}

export async function deletePricingPlan(planId: string): Promise<void> {
  const firestore = assertDb();
  await deleteDoc(doc(firestore, 'pricing', planId));
}

export async function saveFaq(faq: FaqItem): Promise<void> {
  const firestore = assertDb();
  await setDoc(doc(firestore, 'faqs', faq.id), faq);
}

export async function deleteFaq(faqId: string): Promise<void> {
  const firestore = assertDb();
  await deleteDoc(doc(firestore, 'faqs', faqId));
}

export async function saveTestimonial(item: TestimonialItem): Promise<void> {
  const firestore = assertDb();
  await setDoc(doc(firestore, 'testimonials', item.id), item);
}

export async function deleteTestimonial(testimonialId: string): Promise<void> {
  const firestore = assertDb();
  await deleteDoc(doc(firestore, 'testimonials', testimonialId));
}

export async function uploadProjectImage(
  projectId: string,
  variant: 'desktop' | 'mobile',
  file: File
): Promise<string> {
  if (!storage) {
    throw new Error('Firebase Storage no está configurado.');
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
  const fileRef = ref(storage, `projects/${projectId}/${variant}-${Date.now()}-${safeName}`);
  await uploadBytes(fileRef, file);
  return getDownloadURL(fileRef);
}

export async function seedDatabaseWithDefaults(): Promise<void> {
  const firestore = assertDb();
  const batch = writeBatch(firestore);

  batch.set(doc(firestore, 'site', 'config'), defaultSiteConfig);
  defaultProjects.forEach((project) => {
    batch.set(doc(firestore, 'projects', project.id), project);
  });
  defaultPricing.forEach((plan) => {
    batch.set(doc(firestore, 'pricing', plan.id), plan);
  });
  defaultFaqs.forEach((faq) => {
    batch.set(doc(firestore, 'faqs', faq.id), faq);
  });
  defaultTestimonials.forEach((item) => {
    batch.set(doc(firestore, 'testimonials', item.id), item);
  });

  await batch.commit();
}
