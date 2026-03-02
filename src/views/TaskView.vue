<template>
    <div class="task-view">
        <div class="flex flex-col grow items-start justify-between px-4">
            {{ task?.name }}
        </div>
    </div>
</template>

<script setup lang="ts">
import { useBoardStore } from '@/store'
import { useRoute } from 'vue-router'

const store = useBoardStore()
const route = useRoute()

const id = route.params.id! as string
const task = store.getTask(id)

</script>

<style scoped>
@reference "tailwindcss";

.task-view {
    @apply relative flex flex-row bg-white m-32 mx-auto py-4 px-4 text-left rounded max-w-3xl shadow;
}
</style>