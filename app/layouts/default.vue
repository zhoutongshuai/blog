<template>
  <div class="flex flex-col min-h-screen">
    <img
      src="./../assets/images/background.svg"
      alt=""
      class="fixed inset-0 w-full h-full -z-10 blur-[100px]"
    />
    <Header />
    <main class="container mx-auto px-4 pt-24 pb-8 flex-grow">
      <slot></slot>
    </main>
    <!-- <Footer /> -->
  </div>
</template>