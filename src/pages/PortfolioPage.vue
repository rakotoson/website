<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  skills,
  experience as experienceData,
  contactInfo as contactInfoData,
  education as educationData,
  clients,
  figures,
  testimonials
} from '@/data/portfolio';
import { useContactModal } from '@/composables/useContactModal';
import SectionHeader from '@/components/SectionHeader.vue';
import HeaderSection from '@/components/HeaderSection.vue';
import FiguresSection from '@/components/FiguresSection.vue';
import SkillsSection from '@/components/SkillsSection.vue';
import ExperienceSection from '@/components/ExperienceSection.vue';
import ProjectsSection from '@/components/ProjectsSection.vue';
import EducationSection from '@/components/EducationSection.vue';
import EngagementSection from '@/components/EngagementSection.vue';
import TestimonialsSection from '@/components/TestimonialsSection.vue';
import FaqSection from '@/components/FaqSection.vue';
import FinalCta from '@/components/FinalCta.vue';

const { t, locale } = useI18n();
const { openContact } = useContactModal();

const experience = computed(() => experienceData[locale.value]);
const contactInfo = computed(() => contactInfoData[locale.value]);
const education = computed(() => educationData[locale.value]);

const projects = computed(() => {
  const primaryProjects = experience.value.map((exp) => ({ ...exp.projects[0], company: exp.company }));
  const additionalProjects = experience.value.flatMap((exp) =>
    exp.projects.slice(1).map((project) => ({ ...project, company: exp.company }))
  );
  return [...primaryProjects, ...additionalProjects];
});

const startYear = 2017;
const currentYear = new Date().getFullYear();
const yearsOfExperience = currentYear - startYear;

const figureItems = figures.map((figure) => ({
  ...figure,
  value: figure.value.replace('{years}', yearsOfExperience)
}));
</script>

<template>
  <div>
    <HeaderSection
      :contact-info="contactInfo"
      :years-of-experience="yearsOfExperience"
      :clients="clients"
      @get-in-touch="openContact"
    />

    <FiguresSection :items="figureItems" :start-year="startYear" />

    <section id="skills" class="tone-mist scroll-mt-16">
      <div class="shell py-20 sm:py-28">
        <SectionHeader :eyebrow="t('stack.eyebrow')" :title="t('stack.title')" />
        <SkillsSection class="mt-14" :skills="skills" />
      </div>
    </section>

    <!-- The title sits in a 1.25rem padded bar (it pins under the nav), so the top padding is 1.25rem less. -->
    <section id="experience" class="tone-paper scroll-mt-16">
      <ExperienceSection
        class="shell pt-15 pb-20 sm:pt-23 sm:pb-28"
        :eyebrow="t('sections.experience')"
        :title="t('experienceSection.title')"
        :intro="t('about.bio', { years: yearsOfExperience })"
        :items="experience"
      />
    </section>

    <section id="projects" class="tone-brand scroll-mt-16">
      <div class="shell py-20 sm:py-28">
        <SectionHeader :eyebrow="t('sections.projects')" :title="t('projectsSection.title')" />
        <ProjectsSection class="mt-14" :items="projects" />
      </div>
    </section>

    <section id="education" class="tone-mist scroll-mt-16">
      <div class="shell py-20 sm:py-28">
        <SectionHeader :eyebrow="t('sections.education')" :title="t('educationSection.title')" />
        <EducationSection class="mt-14" :items="education" />
      </div>
    </section>

    <EngagementSection @get-in-touch="openContact" />

    <TestimonialsSection :data="testimonials" />

    <FaqSection />

    <FinalCta @get-in-touch="openContact" />
  </div>
</template>
