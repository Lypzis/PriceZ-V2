<template>
  <router-view />
</template>

<script setup>
import { onMounted } from "vue"

onMounted(() => {
  if (typeof document !== "undefined") {
    document.dispatchEvent(new Event("pricez:rendered"))
  }
})
</script>
