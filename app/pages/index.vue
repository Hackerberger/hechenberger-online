<template>
  <div>
    <section>
      <hgroup>
        <h1 class="text-5xl flex gap-5 items-baseline flex-wrap ">
Hallo, ich bin <span class="font-serif text-6xl">Lukas</span> <PUIcon name="smile" />
        </h1>
        <p class="flex text-xl gap-4 mt-6">
          Man findet mich hier:
          <NuxtLink
            external
            to="https://github.com/Hackerberger"
            class="flex items-center gap-1 underline text-blue-800"
          >Github <PUIcon name="github" />
          </NuxtLink>
        </p>
      </hgroup>
    </section>
  </div>
</template>
