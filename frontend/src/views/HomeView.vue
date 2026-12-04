<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import HomeDemo from '@/components/HomeDemo.vue';
import HomeFeaturePreview from '@/components/HomeFeaturePreview.vue';
import { contributionUrl } from '@/config/contributions';
import { useAnalytics } from '@/composables/useAnalytics';
import { useLiveStatsSummary } from '@/composables/useLiveStats';
import { useTestimonials } from '@/composables/useTestimonials';

const REVIEW_HASH = '#leave-review';

const { t, locale } = useI18n();
const route = useRoute();
const router = useRouter();
const { trackEvent } = useAnalytics();
const { summary, hasSummaryError } = useLiveStatsSummary();
const {
  hasTestimonialsError,
  isLoadingTestimonials,
  isSubmittingTestimonial,
  submitTestimonial,
  testimonials
} = useTestimonials();

// Text lives in src/i18n/locales/*.ts under home.*.
const featureIds = ['chatColors', 'censor', 'layers', 'export'];

const figures = computed(() => [
  { id: 'imagesExported', value: summary.value.imagesExported },
  { id: 'visitors', value: summary.value.uniqueUsers }
]);
const showFigures = computed(() => !hasSummaryError.value && figures.value.every((figure) => figure.value > 0));

const visibleTestimonials = computed(() => testimonials.value.slice(0, 6));

const formatDate = (isoString: string) => {
  const date = new Date(isoString);
  return Number.isNaN(date.getTime())
    ? ''
    : new Intl.DateTimeFormat(locale.value, { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
};

const isReviewDialogOpen = ref(false);
const reviewForm = reactive({ name: '', quote: '' });
const reviewAlertTone = ref<'success' | 'error'>('success');
const reviewAlertText = ref('');

const canSubmitReview = computed(() =>
  reviewForm.name.trim().length >= 2
  && reviewForm.quote.trim().length >= 20
);

const submitReview = async () => {
  if (!canSubmitReview.value) return;

  try {
    await submitTestimonial({
      name: reviewForm.name.trim(),
      quote: reviewForm.quote.trim()
    });

    reviewForm.name = '';
    reviewForm.quote = '';
    reviewAlertTone.value = 'success';
    // The backend's confirmation text is English-only, so show our own translated message.
    reviewAlertText.value = t('home.reviewForm.submitted');
  } catch (error) {
    reviewAlertTone.value = 'error';
    reviewAlertText.value = error instanceof Error ? error.message : t('home.reviewForm.failed');
  }
};

// The editor links to /#leave-review after an export.
watch(() => route.hash, (hash) => {
  if (hash === REVIEW_HASH) isReviewDialogOpen.value = true;
}, { immediate: true });

watch(isReviewDialogOpen, (isOpen) => {
  if (isOpen) {
    reviewAlertText.value = '';
  } else if (route.hash === REVIEW_HASH) {
    void router.replace({ hash: '' });
  }
});

const trackContributionClick = () => {
  trackEvent('open_contribution_link', {
    contribution_provider: 'ko-fi',
    link_location: 'home'
  });
};
</script>

<template>
  <div class="home">
    <div class="home-shell">
      <header class="hero">
        <div class="hero-copy">
          <h1>Screenshot <span class="title-accent">Magician</span></h1>
          <p>{{ t('home.hero.lead') }}</p>
          <router-link to="/ssmag" class="home-button">{{ t('home.hero.openEditor') }}</router-link>
        </div>
        <dl v-if="showFigures" class="figures">
          <div v-for="figure in figures" :key="figure.id">
            <dt>{{ t(`home.figures.${figure.id}`) }}</dt>
            <dd>{{ figure.value.toLocaleString(locale) }}</dd>
          </div>
        </dl>
      </header>

      <HomeDemo />

      <section>
        <h2>{{ t('home.features.title') }}</h2>
        <div class="features">
          <div v-for="id in featureIds" :key="id">
            <h3>{{ t(`home.features.items.${id}.title`) }}</h3>
            <p>{{ t(`home.features.items.${id}.description`) }}</p>
            <HomeFeaturePreview :feature="id" />
          </div>
        </div>
      </section>

      <section>
        <div class="section-head">
          <h2>{{ t('home.reviews.title') }}</h2>
          <button type="button" class="home-button home-button--quiet" @click="isReviewDialogOpen = true">
            {{ t('home.reviews.leave') }}
          </button>
        </div>
        <p v-if="isLoadingTestimonials">{{ t('home.reviews.loading') }}</p>
        <div v-else-if="visibleTestimonials.length > 0" class="reviews">
          <figure v-for="testimonial in visibleTestimonials" :key="testimonial.id">
            <blockquote>{{ testimonial.quote }}</blockquote>
            <figcaption>
              <strong>{{ testimonial.name }}</strong>
              <span>{{ formatDate(testimonial.createdAt) }}</span>
            </figcaption>
          </figure>
        </div>
        <p v-else>{{ t(hasTestimonialsError ? 'home.reviews.unavailableTitle' : 'home.reviews.empty') }}</p>
      </section>

      <section v-if="contributionUrl" class="support">
        <div>
          <h2>{{ t('home.support.title') }}</h2>
          <p>{{ t('home.support.body') }}</p>
        </div>
        <a
          :href="contributionUrl"
          target="_blank"
          rel="noopener"
          class="home-button home-button--quiet"
          @click="trackContributionClick"
        >
          {{ t('home.support.button') }}
        </a>
      </section>
    </div>

    <v-dialog v-model="isReviewDialogOpen" max-width="520">
      <v-card theme="default-dark" rounded="lg" class="pa-2">
        <v-card-title class="text-wrap">{{ t('home.reviewForm.title') }}</v-card-title>
        <v-card-text>
          <p class="text-medium-emphasis mb-5">{{ t('home.reviewForm.subtitle') }}</p>
          <v-text-field
            v-model="reviewForm.name"
            :label="t('home.reviewForm.username')"
            variant="outlined"
            density="comfortable"
            maxlength="40"
          ></v-text-field>
          <v-textarea
            v-model="reviewForm.quote"
            :label="t('home.reviewForm.quoteLabel')"
            variant="outlined"
            rows="4"
            auto-grow
            maxlength="280"
            counter
          ></v-textarea>
          <v-alert v-if="reviewAlertText" class="mt-4" :type="reviewAlertTone" variant="tonal" :text="reviewAlertText" />
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn @click="isReviewDialogOpen = false">{{ t('common.close') }}</v-btn>
          <v-btn
            color="primary"
            variant="flat"
            :loading="isSubmittingTestimonial"
            :disabled="!canSubmitReview || isSubmittingTestimonial"
            @click="submitReview"
          >
            {{ t('home.reviewForm.submit') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped>
.home {
  --home-surface: #1a1c1d;
  --home-text: #f5f7fa;
  --home-muted: #a9afb6;
  --home-border: rgba(255, 255, 255, 0.12);
  height: 100%;
  overflow-y: auto;
  background: #121313;
  color: var(--home-text);
  font-size: 1rem;
  line-height: 1.6;
}

.home-shell {
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: 56px 32px 72px;
}

.home h1,
.home h2,
.home h3 {
  line-height: 1.2;
  text-wrap: balance;
}

.home h1 {
  font-size: clamp(2.25rem, 4.5vw, 3.25rem);
  letter-spacing: -0.02em;
}

.title-accent {
  background: linear-gradient(45deg, #42a5f5, #ab47bc);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.home h2 {
  font-size: 1.625rem;
  letter-spacing: -0.01em;
}

.home h3 {
  font-size: 1.0625rem;
}

.home p {
  margin: 0;
  color: var(--home-muted);
}

.home section {
  margin-top: 80px;
}

.hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px 64px;
  margin-bottom: 40px;
}

.hero-copy p {
  max-width: 38em;
  margin: 14px 0 26px;
  font-size: 1.125rem;
}

.home-button {
  display: inline-block;
  flex: none;
  padding: 11px 22px;
  border: 1px solid var(--home-text);
  border-radius: 6px;
  background: var(--home-text);
  color: #121313;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.15s ease;
}

.home-button:hover {
  background: #d5dae0;
}

.home-button:focus-visible {
  outline: 2px solid #64b5f6;
  outline-offset: 3px;
}

.home-button--quiet {
  border-color: var(--home-border);
  background: transparent;
  color: var(--home-text);
}

.home-button--quiet:hover {
  background: rgba(255, 255, 255, 0.07);
}

.figures {
  display: flex;
  flex: none;
  gap: 40px;
}

.figures > div {
  display: flex;
  flex-direction: column-reverse;
}

.figures dt {
  color: var(--home-muted);
  font-size: 0.875rem;
}

.figures dd {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.3;
}

.features {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px;
  margin-top: 28px;
}

.features > div {
  display: flex;
  flex-direction: column;
}

.features > div > p {
  margin: 8px 0 18px;
  font-size: 0.9375rem;
}

/* Previews line up along the bottom of the row. */
.features .preview {
  margin-top: auto;
}

.section-head,
.support {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px 48px;
}

.section-head {
  margin-bottom: 24px;
}

.support p {
  max-width: 46em;
  margin-top: 8px;
}

.reviews {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
}

.reviews figure {
  margin: 0;
  padding: 24px;
  border: 1px solid var(--home-border);
  border-radius: 8px;
  background: var(--home-surface);
}

.reviews blockquote {
  margin: 0 0 14px;
  max-width: 46em;
  font-size: 1.0625rem;
  overflow-wrap: anywhere;
}

.reviews figcaption {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  color: var(--home-muted);
  font-size: 0.875rem;
}

.reviews strong {
  color: var(--home-text);
}

@media (max-width: 960px) {
  .hero {
    flex-direction: column;
    align-items: flex-start;
  }

  .features {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .home-shell {
    padding: 32px 16px 48px;
  }

  .home section {
    margin-top: 56px;
  }

  .features {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .section-head,
  .support {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
