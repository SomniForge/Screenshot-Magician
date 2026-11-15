<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { contributionUrl } from '@/config/contributions';
import { useAnalytics } from '@/composables/useAnalytics';
import { useLiveStatsSummary } from '@/composables/useLiveStats';
import { useTestimonials } from '@/composables/useTestimonials';

const { t, locale } = useI18n();

const formatNumber = (value: number) => value.toLocaleString(locale.value);

// Text lives in src/i18n/locales/*.ts under home.*; these lists only hold ids, icons and data.
const features = [
  { id: 'saveHours', icon: 'mdi-clock-fast' },
  { id: 'chatStyling', icon: 'mdi-message-text' },
  { id: 'oneClick', icon: 'mdi-gesture' },
  { id: 'quickExport', icon: 'mdi-export' }
];

// Durations are [min, max] minutes for Photoshop and seconds for Screenshot Magician.
const timeComparison = [
  { id: 'importPosition', photoshop: [3, 5], magician: 10 },
  { id: 'formatChat', photoshop: [5, 10], magician: 5 },
  { id: 'censor', photoshop: [2, 3], magician: 5 },
  { id: 'export', photoshop: [1, 2], magician: 2 }
];

const reviewForm = reactive({
  name: '',
  quote: '',
  rating: 5
});

const reviewAlertTone = ref<'success' | 'error' | 'info'>('success');
const reviewAlertText = ref('');
const route = useRoute();

const { trackEvent } = useAnalytics();
const { summary, hasSummaryError, lastSummaryRefreshAt } = useLiveStatsSummary();
const {
  hasTestimonialsError,
  isLoadingTestimonials,
  isSubmittingTestimonial,
  submitTestimonial,
  testimonials
} = useTestimonials();

const liveStatCards = [
  { id: 'uniqueUsers', value: () => summary.value.uniqueUsers, icon: 'mdi-account-group', tone: 'primary' },
  { id: 'imagesExported', value: () => summary.value.imagesExported, icon: 'mdi-image-multiple', tone: 'success' },
  { id: 'activeNow', value: () => summary.value.activeUsers, icon: 'mdi-access-point', tone: 'info' },
  { id: 'uniqueExporters', value: () => summary.value.uniqueExporters, icon: 'mdi-tray-arrow-up', tone: 'warning' }
];

const interestingStatCards = [
  { id: 'totalVisits', value: () => summary.value.totalVisits },
  { id: 'avgExports', value: () => summary.value.averageExportsPerUser }
];

const testimonialCards = computed(() => testimonials.value.slice(0, 6));
const featuredTestimonial = computed(() => testimonialCards.value[0] ?? null);

const averageReviewRating = computed(() => {
  if (testimonials.value.length === 0) return 0;

  const total = testimonials.value.reduce((sum, testimonial) => sum + testimonial.rating, 0);
  return Number((total / testimonials.value.length).toFixed(1));
});

const canSubmitReview = computed(() =>
  reviewForm.name.trim().length >= 2
  && reviewForm.quote.trim().length >= 20
  && reviewForm.rating >= 1
  && reviewForm.rating <= 5
);

const formatRelativeDate = (isoString: string) => {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return t('home.reviews.recently');
  }

  return new Intl.DateTimeFormat(locale.value, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
};

const getTestimonialInitials = (name: string) => name
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2)
  .map((part) => part[0]?.toUpperCase() ?? '')
  .join('') || '?';

const trustStripItems = computed(() => [
  {
    icon: 'mdi-star-circle-outline',
    label: t('home.trust.averageReview'),
    value: testimonialCards.value.length > 0 ? `${averageReviewRating.value.toLocaleString(locale.value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}/5` : t('home.trust.new')
  },
  {
    icon: 'mdi-comment-quote-outline',
    label: t('home.trust.communityReviews'),
    value: testimonials.value.length > 0 ? formatNumber(testimonials.value.length) : t('home.trust.beFirst')
  },
  {
    icon: 'mdi-image-multiple-outline',
    label: t('home.trust.imagesExported'),
    value: formatNumber(summary.value.imagesExported)
  }
]);

const submitReview = async () => {
  if (!canSubmitReview.value) {
    reviewAlertTone.value = 'info';
    reviewAlertText.value = t('home.reviewForm.incomplete');
    return;
  }

  try {
    await submitTestimonial({
      name: reviewForm.name.trim(),
      quote: reviewForm.quote.trim(),
      rating: reviewForm.rating
    });

    reviewForm.name = '';
    reviewForm.quote = '';
    reviewForm.rating = 5;
    reviewAlertTone.value = 'success';
    // The backend's confirmation text is English-only, so show our own translated message.
    reviewAlertText.value = t('home.reviewForm.submitted');
  } catch (error) {
    reviewAlertTone.value = 'error';
    reviewAlertText.value = error instanceof Error
      ? error.message
      : t('home.reviewForm.failed');
  }
};

const trackContributionClick = (location: string) => {
  trackEvent('open_contribution_link', {
    contribution_provider: 'ko-fi',
    link_location: location
  });
};

const scrollToHashTarget = async (hash = route.hash) => {
  if (!hash) return;

  await nextTick();
  window.requestAnimationFrame(() => {
    const target = document.querySelector(hash);
    if (!(target instanceof HTMLElement)) return;

    target.scrollIntoView({
      behavior: 'smooth',
      block: hash === '#leave-review' ? 'center' : 'start'
    });
  });
};

onMounted(() => {
  void scrollToHashTarget();
});

watch(() => route.hash, (hash) => {
  void scrollToHashTarget(hash);
});
</script>

<template>
  <div class="home-container">
    <section class="hero-section">
      <v-container class="home-shell home-shell--hero pt-16 pb-8">
        <v-row align="center" justify="center">
          <v-col cols="12" class="text-center hero-copy-column">
            <h1 class="text-h2 font-weight-bold mb-6">
              {{ t('home.hero.titleStart') }}
              <span class="gradient-text">{{ t('home.hero.titleAccent') }}</span>
            </h1>
            <p class="text-h6 text-medium-emphasis mb-4">
              {{ t('home.hero.lead') }}
            </p>
            <p class="text-h5 gradient-text mb-8">
              {{ t('home.hero.tagline') }}
            </p>
            <div class="hero-actions">
              <router-link to="/ssmag" style="text-decoration: none;">
                <v-btn
                  size="x-large"
                  color="primary"
                  class="px-8 text-uppercase"
                >
                  {{ t('home.hero.getStarted') }}
                  <v-icon end icon="mdi-arrow-right" class="ml-2"></v-icon>
                </v-btn>
              </router-link>
              <a href="#reviews" style="text-decoration: none;">
                <v-btn
                  size="x-large"
                  variant="tonal"
                  color="primary"
                  class="px-8 text-uppercase"
                >
                  {{ t('home.hero.leaveReview') }}
                  <v-icon end icon="mdi-star-outline" class="ml-2"></v-icon>
                </v-btn>
              </a>
            </div>
            <div class="hero-scroll-cue mt-8">
              <a href="#reviews" class="hero-scroll-link">
                <span>{{ t('home.hero.seeReviews') }}</span>
                <v-icon icon="mdi-chevron-down"></v-icon>
              </a>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <section id="social-proof" class="trust-strip-section">
      <v-container class="home-shell home-shell--wide pt-0 pb-10">
        <v-row class="mb-6">
          <v-col cols="12">
            <div class="trust-strip">
              <div
                v-for="item in trustStripItems"
                :key="item.label"
                class="trust-strip-item"
              >
                <v-avatar size="42" variant="tonal" color="primary">
                  <v-icon :icon="item.icon"></v-icon>
                </v-avatar>
                <div>
                  <div class="text-overline trust-strip-label">{{ item.label }}</div>
                  <div class="text-h6 trust-strip-value">{{ item.value }}</div>
                </div>
              </div>
            </div>
          </v-col>
        </v-row>

        <v-row v-if="featuredTestimonial" class="mb-2">
          <v-col cols="12">
            <v-card class="featured-testimonial-card" rounded="xl">
              <v-card-item>
                <template #prepend>
                  <v-avatar class="testimonial-avatar" size="48">
                    {{ getTestimonialInitials(featuredTestimonial.name) }}
                  </v-avatar>
                </template>
                <v-card-title class="d-flex align-center flex-wrap ga-2">
                  <span>{{ t('home.featured.title') }}</span>
                  <span class="text-body-2 text-medium-emphasis">
                    {{ t('home.featured.averageRating', { rating: averageReviewRating.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) }) }}
                  </span>
                </v-card-title>
                <v-card-subtitle>
                  {{ t('home.featured.from', { name: featuredTestimonial.name }) }}
                </v-card-subtitle>
                <template #append>
                  <v-btn variant="text" color="primary" href="#reviews">
                    {{ t('home.featured.readMore') }}
                  </v-btn>
                </template>
              </v-card-item>
              <v-card-text>
                <div class="testimonial-stars mb-3" :aria-label="t('home.reviews.starsAria', { n: featuredTestimonial.rating })">
                  <v-icon
                    v-for="star in 5"
                    :key="`featured-${star}`"
                    :icon="star <= featuredTestimonial.rating ? 'mdi-star' : 'mdi-star-outline'"
                    size="18"
                  ></v-icon>
                </div>
                <p class="featured-testimonial-quote mb-0">“{{ featuredTestimonial.quote }}”</p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <section class="features-section">
      <v-container class="home-shell home-shell--wide pt-6 pb-14">
        <v-row>
          <v-col cols="12" class="text-center mb-12">
            <h2 class="text-h4 font-weight-bold mb-3">{{ t('home.features.title') }}</h2>
            <p class="text-medium-emphasis">{{ t('home.features.subtitle') }}</p>
          </v-col>
        </v-row>
        <v-row>
          <v-col
            v-for="feature in features"
            :key="feature.id"
            cols="12"
            sm="6"
            md="3"
          >
            <v-hover v-slot="{ isHovering, props }">
              <v-card
                v-bind="props"
                :elevation="isHovering ? 8 : 2"
                :class="['feature-card', { 'on-hover': isHovering }]"
                min-height="220"
              >
                <v-card-item>
                  <v-icon
                    :icon="feature.icon"
                    size="48"
                    class="mb-4 gradient-icon"
                  ></v-icon>
                  <v-card-title class="text-h6 mb-2 text-wrap">{{ t(`home.features.items.${feature.id}.title`) }}</v-card-title>
                  <v-card-text class="text-medium-emphasis">
                    {{ t(`home.features.items.${feature.id}.description`) }}
                  </v-card-text>
                </v-card-item>
              </v-card>
            </v-hover>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <section id="reviews" class="reviews-section">
      <v-container class="py-14">
        <v-row align="end" class="mb-6">
          <v-col cols="12" md="7">
            <h2 class="text-h4 font-weight-bold mb-3">{{ t('home.reviews.title') }}</h2>
            <p class="text-medium-emphasis mb-0">
              {{ t('home.reviews.subtitle') }}
            </p>
          </v-col>
          <v-col cols="12" md="5" class="text-md-right">
            <div class="review-summary-chip">
              <v-icon icon="mdi-star" class="mr-2"></v-icon>
              <span v-if="testimonialCards.length > 0">
                {{ t('home.reviews.summary', { rating: averageReviewRating.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), n: testimonials.length }, testimonials.length) }}
              </span>
              <span v-else>
                {{ t('home.reviews.beFirst') }}
              </span>
            </div>
          </v-col>
        </v-row>

        <v-row class="ga-md-0 ga-6">
          <v-col cols="12" md="7">
            <div v-if="isLoadingTestimonials" class="text-medium-emphasis">
              {{ t('home.reviews.loading') }}
            </div>
            <v-row v-else-if="testimonialCards.length > 0">
              <v-col
                v-for="testimonial in testimonialCards"
                :key="testimonial.id"
                cols="12"
                md="6"
              >
                <v-card class="testimonial-card" rounded="xl" height="100%">
                  <v-card-item>
                    <template #prepend>
                      <v-avatar class="testimonial-avatar" size="44">
                        {{ getTestimonialInitials(testimonial.name) }}
                      </v-avatar>
                    </template>
                    <v-card-title>{{ testimonial.name }}</v-card-title>
                    <template #append>
                      <div class="testimonial-date text-caption text-medium-emphasis">
                        {{ formatRelativeDate(testimonial.createdAt) }}
                      </div>
                    </template>
                  </v-card-item>
                  <v-card-text>
                    <div class="testimonial-stars mb-3" :aria-label="t('home.reviews.starsAria', { n: testimonial.rating })">
                      <v-icon
                        v-for="star in 5"
                        :key="`${testimonial.id}-${star}`"
                        :icon="star <= testimonial.rating ? 'mdi-star' : 'mdi-star-outline'"
                        size="18"
                      ></v-icon>
                    </div>
                    <p class="testimonial-quote mb-0">“{{ testimonial.quote }}”</p>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
            <v-card v-else class="testimonial-empty-card" rounded="xl">
              <v-card-text class="text-medium-emphasis">
                {{ t('home.reviews.empty') }}
              </v-card-text>
            </v-card>

            <v-alert
              v-if="hasTestimonialsError"
              class="mt-4"
              type="warning"
              variant="tonal"
              :title="t('home.reviews.unavailableTitle')"
              :text="t('home.reviews.unavailableText')"
            />
          </v-col>

          <v-col id="leave-review" cols="12" md="5">
            <v-card class="review-form-card" rounded="xl">
              <v-card-item>
                <v-card-title class="text-h5 text-wrap">{{ t('home.reviewForm.title') }}</v-card-title>
                <v-card-subtitle>
                  {{ t('home.reviewForm.subtitle') }}
                </v-card-subtitle>
              </v-card-item>
              <v-card-text>
                <v-text-field
                  v-model="reviewForm.name"
                  :label="t('home.reviewForm.username')"
                  variant="outlined"
                  density="comfortable"
                  maxlength="40"
                  counter
                ></v-text-field>
                <div class="text-subtitle-2 mb-2">{{ t('home.reviewForm.rating') }}</div>
                <v-rating
                  v-model="reviewForm.rating"
                  color="amber"
                  active-color="amber"
                  hover
                  density="comfortable"
                  length="5"
                  class="mb-4"
                ></v-rating>
                <v-textarea
                  v-model="reviewForm.quote"
                  :label="t('home.reviewForm.quoteLabel')"
                  variant="outlined"
                  rows="5"
                  auto-grow
                  maxlength="280"
                  counter
                ></v-textarea>
                <div class="text-caption text-medium-emphasis">
                  {{ t('home.reviewForm.hint') }}
                </div>
                <v-alert
                  v-if="reviewAlertText"
                  class="mt-4"
                  :type="reviewAlertTone"
                  variant="tonal"
                  :text="reviewAlertText"
                />
              </v-card-text>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                  color="primary"
                  size="large"
                  :loading="isSubmittingTestimonial"
                  :disabled="!canSubmitReview || isSubmittingTestimonial"
                  @click="submitReview"
                >
                  {{ t('home.reviewForm.submit') }}
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <section class="stats-section">
      <v-container class="py-14">
        <v-row align="end" class="mb-6">
          <v-col cols="12" md="8">
            <h2 class="text-h4 font-weight-bold mb-3">{{ t('home.stats.title') }}</h2>
            <p class="text-medium-emphasis mb-0">
              {{ t('home.stats.subtitle') }}
            </p>
          </v-col>
          <v-col cols="12" md="4" class="text-md-right">
            <span class="stats-updated text-medium-emphasis">
              {{ t('home.stats.updated', { time: new Date(lastSummaryRefreshAt).toLocaleTimeString(locale) }) }}
            </span>
          </v-col>
        </v-row>

        <v-row class="mb-6">
          <v-col
            v-for="stat in liveStatCards"
            :key="stat.id"
            cols="12"
            sm="6"
            md="3"
          >
            <v-card class="stats-card" rounded="xl">
              <v-card-item>
                <template #prepend>
                  <v-avatar :color="stat.tone" variant="tonal" size="44">
                    <v-icon :icon="stat.icon" />
                  </v-avatar>
                </template>
                <v-card-subtitle class="text-wrap">{{ t(`home.stats.cards.${stat.id}.title`) }}</v-card-subtitle>
                <v-card-title class="text-h4 mt-2">{{ formatNumber(stat.value()) }}</v-card-title>
                <v-card-text class="text-medium-emphasis">
                  {{ t(`home.stats.cards.${stat.id}.caption`) }}
                </v-card-text>
              </v-card-item>
            </v-card>
          </v-col>
        </v-row>

        <v-row>
          <v-col
            v-for="stat in interestingStatCards"
            :key="stat.id"
            cols="12"
            md="6"
          >
            <v-card class="stats-card stats-card--compact" rounded="xl">
              <v-card-item>
                <v-card-subtitle class="text-wrap">{{ t(`home.stats.cards.${stat.id}.title`) }}</v-card-subtitle>
                <v-card-title class="text-h4 mt-2">{{ formatNumber(stat.value()) }}</v-card-title>
                <v-card-text class="text-medium-emphasis">
                  {{ t(`home.stats.cards.${stat.id}.caption`) }}
                </v-card-text>
              </v-card-item>
            </v-card>
          </v-col>
        </v-row>

        <v-alert
          v-if="hasSummaryError"
          class="mt-6"
          type="warning"
          variant="tonal"
          :title="t('home.stats.offlineTitle')"
          :text="t('home.stats.offlineText')"
        />
      </v-container>
    </section>

    <section class="comparison-section">
      <v-container class="py-14">
        <v-row>
          <v-col cols="12" class="text-center mb-12">
            <h2 class="text-h4 font-weight-bold mb-3">{{ t('home.comparison.title') }}</h2>
            <p class="text-medium-emphasis">{{ t('home.comparison.subtitle') }}</p>
          </v-col>
        </v-row>
        <v-row justify="center">
          <v-col cols="12" md="8">
            <v-table class="comparison-table">
              <thead>
                <tr>
                  <th class="text-start">{{ t('home.comparison.action') }}</th>
                  <th class="text-center">Photoshop</th>
                  <th class="text-center">{{ t('common.appName') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in timeComparison" :key="item.id">
                  <td>{{ t(`home.comparison.rows.${item.id}`) }}</td>
                  <td class="text-center photoshop-time">{{ t('home.comparison.minutesRange', { min: item.photoshop[0], max: item.photoshop[1] }) }}</td>
                  <td class="text-center magician-time">{{ t('home.comparison.seconds', { n: item.magician }) }}</td>
                </tr>
                <tr class="total-row">
                  <td class="text-start font-weight-bold">{{ t('home.comparison.total') }}</td>
                  <td class="text-center photoshop-time">{{ t('home.comparison.minutesRange', { min: 11, max: 20 }) }}</td>
                  <td class="text-center magician-time">{{ t('home.comparison.seconds', { n: 22 }) }}</td>
                </tr>
              </tbody>
            </v-table>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <section v-if="contributionUrl" class="contribution-section">
      <v-container class="home-shell home-shell--wide py-10">
        <div class="contribution-panel">
          <div class="contribution-copy">
            <div class="text-overline contribution-kicker">{{ t('home.support.kicker') }}</div>
            <h2 class="text-h5 font-weight-bold mb-2">{{ t('home.support.title') }}</h2>
            <p class="text-medium-emphasis mb-0">
              {{ t('home.support.body') }}
            </p>
          </div>
          <v-btn
            :href="contributionUrl"
            target="_blank"
            rel="noopener"
            color="primary"
            variant="tonal"
            size="large"
            prepend-icon="mdi-coffee-outline"
            class="contribution-button"
            @click="trackContributionClick('home')"
          >
            {{ t('home.support.button') }}
          </v-btn>
        </div>
      </v-container>
    </section>
  </div>
</template>

<style scoped>
.home-container {
  --home-bg: #121313;
  --home-surface: #1e1e1e;
  --home-text: #f5f7fa;
  --home-muted: rgba(245, 247, 250, 0.72);
  --home-border: rgba(255, 255, 255, 0.08);
  --home-border-strong: rgba(255, 255, 255, 0.14);
  --home-accent-a: #42a5f5;
  --home-accent-b: #ab47bc;
  background-color: #121313;
  min-height: 100%;
  height: 100%;
  overflow-y: auto;
  scroll-behavior: smooth;
  scroll-padding-top: 24px;
  position: relative;
  color: var(--home-text);
}

.hero-section {
  position: relative;
  overflow: hidden;
}

.home-shell {
  width: min(100%, 1180px);
  margin: 0 auto;
}

.home-shell--hero {
  width: min(100%, 1040px);
}

.home-shell--wide {
  width: min(100%, 1320px);
}

.hero-copy-column {
  max-width: 920px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at center,
    rgba(66, 66, 66, 0.1) 0%,
    rgba(18, 19, 19, 0) 50%
  );
  animation: rotate 30s linear infinite;
}

.hero-actions {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
}

.hero-scroll-cue {
  display: flex;
  justify-content: center;
}

.hero-scroll-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 999px;
  color: var(--home-muted);
  text-decoration: none;
  transition: color 0.2s ease;
}

.hero-scroll-link:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--home-text);
}

.trust-strip-section {
  position: relative;
  z-index: 1;
}

.trust-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.trust-strip-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  border-radius: 20px;
  border: 1px solid var(--home-border);
  background:
    linear-gradient(160deg, rgba(66, 165, 245, 0.1), rgba(171, 71, 188, 0.05)),
    rgba(255, 255, 255, 0.02);
}

.trust-strip-label {
  letter-spacing: 0.08em;
  color: var(--home-muted);
}

.trust-strip-value {
  line-height: 1.1;
}

.featured-testimonial-card {
  background:
    linear-gradient(125deg, rgba(66, 165, 245, 0.14), rgba(171, 71, 188, 0.08)),
    var(--home-surface);
  border: 1px solid var(--home-border);
  color: var(--home-text) !important;
}

.featured-testimonial-quote {
  font-size: 1rem;
  line-height: 1.75;
}

.gradient-text {
  background: linear-gradient(45deg, var(--home-accent-a), var(--home-accent-b));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  display: inline-block;
}

.gradient-icon {
  background: linear-gradient(45deg, var(--home-accent-a), var(--home-accent-b));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.feature-card {
  transition: all 0.3s ease;
  background-color: var(--home-surface);
  border: 1px solid var(--home-border);
  color: var(--home-text) !important;
}

.reviews-section {
  background:
    radial-gradient(circle at top left, rgba(66, 165, 245, 0.1), rgba(18, 19, 19, 0) 42%),
    radial-gradient(circle at bottom right, rgba(171, 71, 188, 0.12), rgba(18, 19, 19, 0) 38%);
  scroll-margin-top: 24px;
}

.stats-section {
  scroll-margin-top: 24px;
}

.contribution-section {
  border-top: 1px solid var(--home-border);
}

.contribution-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px;
  border: 1px solid var(--home-border);
  border-radius: 8px;
  background:
    linear-gradient(135deg, rgba(76, 175, 80, 0.12), rgba(66, 165, 245, 0.08)),
    rgba(255, 255, 255, 0.02);
}

.contribution-copy {
  max-width: 760px;
}

.contribution-kicker {
  color: #81c784;
  letter-spacing: 0.08em;
}

.contribution-button {
  flex: 0 0 auto;
}

.review-summary-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 18px;
  border: 1px solid var(--home-border);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
}

.testimonial-card,
.review-form-card,
.testimonial-empty-card,
.stats-card {
  background:
    linear-gradient(160deg, rgba(66, 165, 245, 0.12), rgba(171, 71, 188, 0.06)),
    var(--home-surface);
  border: 1px solid var(--home-border);
  color: var(--home-text) !important;
}

.review-form-card {
  position: sticky;
  top: 24px;
}

.testimonial-empty-card {
  background:
    linear-gradient(160deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01)),
    var(--home-surface);
}

.testimonial-avatar {
  background: linear-gradient(135deg, rgba(66, 165, 245, 0.9), rgba(171, 71, 188, 0.85));
  color: white;
  font-weight: 700;
}

.testimonial-stars {
  display: inline-flex;
  gap: 4px;
  color: #ffca28;
}

.testimonial-quote {
  font-size: 0.98rem;
  line-height: 1.7;
}

.testimonial-date {
  white-space: nowrap;
}

.stats-card {
  height: 100%;
}

.stats-card--compact {
  background:
    linear-gradient(160deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01)),
    var(--home-surface);
}

.stats-updated {
  display: inline-block;
  padding-top: 8px;
}

.feature-card.on-hover {
  transform: translateY(-5px);
  border-color: var(--home-border-strong);
}

.comparison-table {
  background-color: var(--home-surface) !important;
  border: 1px solid var(--home-border);
  border-radius: 8px;
  color: var(--home-text) !important;
}

.photoshop-time {
  color: #ff5252 !important;
}

.magician-time {
  color: #4caf50 !important;
}

.total-row {
  border-top: 2px solid var(--home-border-strong);
}

.total-row td {
  padding-top: 16px !important;
}

.home-container :deep(.text-medium-emphasis) {
  color: var(--home-muted) !important;
}

.home-container :deep(.v-card-title),
.home-container :deep(.v-card-text),
.home-container :deep(.v-table),
.home-container :deep(.v-table th),
.home-container :deep(.v-table td) {
  color: var(--home-text) !important;
}

.home-container :deep(.v-table thead th) {
  font-weight: 700;
}

.home-container :deep(.v-table tbody tr:not(:last-child) td) {
  border-bottom-color: var(--home-border) !important;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 960px) {
  .review-form-card {
    position: static;
  }

  .trust-strip {
    grid-template-columns: 1fr;
  }

  .home-shell,
  .home-shell--hero,
  .home-shell--wide {
    width: 100%;
  }

  .contribution-panel {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 600px) {
  .text-h2 {
    font-size: 2.5rem !important;
  }

  .text-h6 {
    font-size: 1rem !important;
  }

  .hero-actions {
    width: 100%;
  }

  .hero-actions :deep(.v-btn) {
    width: 100%;
  }

  .contribution-button {
    width: 100%;
  }
}
</style>
