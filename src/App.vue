<script setup>
import EsAbc from './EsAbc.vue'
</script>

<template>
  <EsAbc>
    <template #head(foo.bar)>
      foo bar
    </template>
  </EsAbc>
</template>
