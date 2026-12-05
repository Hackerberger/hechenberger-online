<template>
  <div class="bg-amber-50 h-full">
    <!-- Header -->
    <div />

    <div class="min-h-screen">
      <!-- Content -->
      <slot />
    </div>

    <!-- Footer -->
    <div class="bg-amber-100 gap-4 flex items-baseline justify-end p-8">
      <NuxtLink
        to="/"
        class="underline text-blue-800"
      >Start</NuxtLink>
      |
      <NuxtLink
        to="/impressum"
        class="underline text-blue-800"
      >Impressum</NuxtLink>
      |
      <NuxtLink
        to="/datenschutz"
        class="underline text-blue-800"
      >Datenschutz</NuxtLink>
    </div>
  </div>
</template>
