<script setup>
const { locale } = useI18n();
</script>

<template>
  <section>
    <!-- Hero banner -->
    <div class="ejournal-hero">
      <NuxtImg
        type="webp"
        src="https://kandaga.unpad.ac.id/backoffice/assets/ACFE8D01-7E69-4905-B70A-6F043E94C7E8"
        class="ejournal-hero-img"
        alt="Panduan akses e-journal"
      />
      <div class="ejournal-hero-overlay" />
      <div class="ejournal-hero-content">
        <span class="section-badge">
          <div class="i-mdi-book-open-page-variant w-3.5 h-3.5" />
          Panduan
        </span>
        <h2 class="ejournal-hero-title">{{ $t("eJournalAccess") }}</h2>
        <p class="ejournal-hero-subtitle">
          {{ $t("eJournalAccessDescription") }}
        </p>
        <a
          href="https://pintu.unpad.ac.id"
          target="_blank"
          rel="noopener noreferrer"
          class="ejournal-cta"
        >
          <div class="i-mdi-open-in-new w-4 h-4" />
          Pintu Unpad
        </a>
      </div>
    </div>

    <!-- Guide content -->
    <div class="ejournal-wrap">
      <div class="ejournal-card">
        <h3 class="ejournal-heading">{{ $t("eJournalHeader") }}</h3>
        <p class="ejournal-text">{{ $t("eJournalHeaderDescription") }}</p>
        <p class="ejournal-text">{{ $t("eJournalHelper") }}</p>
        <div class="ejournal-video">
          <iframe
            v-if="locale === 'id'"
            src="https://www.youtube-nocookie.com/embed/_nMfHZ_1kGQ?si=8RQTyExDlf9dlMyB"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          />
          <iframe
            v-else
            src="https://www.youtube-nocookie.com/embed/dyw6DvTAelo?si=aFH7htDd4nDo11FL"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ejournal-hero {
  position: relative;
  min-height: 18rem;
  display: flex;
  align-items: flex-end;
}

.ejournal-hero-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ejournal-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(6, 6, 18, 0.45) 0%,
    rgba(6, 6, 18, 0.55) 50%,
    rgba(6, 6, 18, 0.88) 100%
  );
}

.ejournal-hero-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 56rem;
  margin: 0 auto;
  padding: 4.5rem 1.5rem 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.section-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #f9b129;
  background: rgba(249, 177, 41, 0.15);
  border: 1px solid rgba(249, 177, 41, 0.3);
  padding: 0.4rem 1rem;
  border-radius: 9999px;
}

.ejournal-hero-title {
  font-size: clamp(1.5rem, 3.5vw, 2.5rem);
  font-weight: 800;
  color: white;
  line-height: 1.25;
  margin-top: 1rem;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.4);
}

.ejournal-hero-subtitle {
  max-width: 42rem;
  color: rgba(255, 255, 255, 0.85);
  margin-top: 0.75rem;
}

.ejournal-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.75rem;
  background: #f9b129;
  color: #1a0f00;
  font-weight: 700;
  font-size: 0.9rem;
  padding: 0.75rem 2rem;
  border-radius: 9999px;
  text-decoration: none;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.ejournal-cta:hover {
  background: #1a1a2e;
  color: white;
  transform: translateY(-2px);
}

.ejournal-wrap {
  max-width: 56rem;
  margin: 0 auto;
  padding: 2.5rem 1rem;
}

.ejournal-card {
  background: white;
  border-radius: 1.25rem;
  padding: 2.5rem;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
}

.ejournal-heading {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a2e;
  text-align: center;
  margin-bottom: 1.5rem;
}

.ejournal-text {
  font-size: 1rem;
  line-height: 1.85;
  color: #2a2a2a;
  text-align: justify;
  margin-bottom: 1.25rem;
}

.ejournal-video {
  aspect-ratio: 16 / 9;
  width: 100%;
  border-radius: 0.85rem;
  overflow: hidden;
  box-shadow: 0 6px 24px rgba(26, 26, 46, 0.12);
  margin-top: 1.75rem;
}

.ejournal-video iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

@media (max-width: 640px) {
  .ejournal-card {
    padding: 1.5rem;
  }

  .ejournal-hero-content {
    padding: 3rem 1.5rem 2rem;
  }
}
</style>
