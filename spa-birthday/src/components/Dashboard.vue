<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import BIRTDAY_API from '../API/birthdayAPi'

interface Holiday {
    date: string
    localName: string
    name: string
    countryCode: string
    fixed: boolean
    global: boolean
    counties: string[] | null
    launchYear: number | null
    types: string[]
}

const holidays = ref<Holiday[]>([])
const loading = ref(false)
const error = ref(false)

async function getHolidays() {
    loading.value = true
    error.value = false
    try {
        const res = await BIRTDAY_API.get('/AR')
        holidays.value = res.data
    } catch (err) {
        console.error(err)
        error.value = true
    } finally {
        loading.value = false
    }
}

const totalHolidays = computed(() => holidays.value.length)

const holidaysByMonth = computed(() => {
    const grouped: Record<string, Holiday[]> = {}

    holidays.value.forEach(h => {
        const month = new Date(h.date).toLocaleString('es-AR', {
            month: 'long'
        })
        if (!grouped[month]) grouped[month] = []
        grouped[month].push(h)
    })

    return grouped
})

function formatDate(date: string) {
    return new Date(date).toLocaleDateString('es-AR', {
        weekday: 'long',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    })
}

onMounted(() => {
    getHolidays()
})
</script>

<template>
    <div class="container py-5">
        <div class="row mb-4">
            <div class="col">
                <h1 class="fw-bold">Feriados Argentina 2026</h1>
                <p class="text-muted mb-1">
                    Código de país: AR
                </p>
                <span class="badge bg-primary fs-6">
                    Total de feriados: {{ totalHolidays }}
                </span>
            </div>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="text-center py-5">
            <div class="spinner-border text-primary" role="status"></div>
            <p class="mt-3">Cargando feriados...</p>
        </div>

        <!-- Error -->
        <div v-else-if="error" class="alert alert-danger">
            Error al obtener los feriados.
        </div>

        <!-- Content -->
        <div v-else>
            <div v-for="(items, month) in holidaysByMonth" :key="month" class="mb-5">
                <h3 class="text-capitalize border-bottom pb-2 mb-4">
                    {{ month }}
                </h3>

                <div class="row g-4">
                    <div v-for="holiday in items" :key="holiday.date" class="col-12 col-md-6 col-lg-4">
                        <div class="card h-100 shadow-sm border-0">
                            <div class="card-body d-flex flex-column">
                                <h5 class="card-title fw-bold">
                                    {{ holiday.localName }}
                                </h5>

                                <p class="text-muted small mb-2">
                                    {{ holiday.name }}
                                </p>

                                <p class="mb-2">
                                    <strong>Fecha:</strong>
                                    {{ formatDate(holiday.date) }}
                                </p>

                                <div class="mt-auto">
                                    <span v-for="type in holiday.types" :key="type" class="badge bg-success me-2">
                                        {{ type }}
                                    </span>

                                    <span v-if="holiday.global" class="badge bg-info text-dark">
                                        Nacional
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
</template>

<style scoped>
h1 {
    letter-spacing: 0.5px;
}
</style>
