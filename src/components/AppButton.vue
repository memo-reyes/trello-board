<template>
    <button type="button" class="btn" :class="classes">
    </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const { type } = defineProps({
    type: {
        type: String,
    }
});

const classes = computed(() => {
    if(type === 'danger') {
        return 'bg-red-500'
    }

    return 'bg-indigo-500'
});
</script>

<style scoped>
@reference "tailwindcss";

.btn {
    @apply inline-flex px-4 py-2 text-white font-bold rounded items-center;
}
</style>