<script setup lang="ts">
useSeoMeta({
  title: 'GeoShield | Predict. Protect. Preserve.',
  description:
    'GeoShield is an AI-powered watershed monitoring and early disaster warning system with real-time risk analysis and interactive geospatial maps.',
  ogTitle: 'GeoShield | Predict. Protect. Preserve.',
  ogDescription:
    'AI-powered watershed monitoring and early disaster warning system.',
  ogImage: 'https://geoshield-monitoring-system.vercel.app/about-landscape.jpg',
  ogUrl: 'https://geoshield-monitoring-system.vercel.app/',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div>
    <HomeHero />
    <HomeStats />
    <HomeFeatures />
    <HomeRiskMap />
    <HomeAbout />
  </div>
</template>