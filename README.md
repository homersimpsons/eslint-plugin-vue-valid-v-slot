## Setup

```vue
// EsAbc.vue
<slot name="head(foo.bar)" />
```

```vue
// App.vue
<template #head(foo.bar) /> <!-- lint fails here -->
```

## Reproduction

1. `git clone`
2. `npm install`
3. `npm run lint`

The project work with `npm run dev`.
