<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import WEATHER_API from '../API/wheaterAPi'

const weather = ref<any>(null)
const loading = ref(false)
const error = ref(false)

async function getWeather() {
    loading.value = true
    error.value = false
    try {
        const res = await WEATHER_API.get('/forecast?latitude=-34.6037&longitude=-58.3816&daily=temperature_2m_max,temperature_2m_min')
        weather.value = res.data
    } catch (err) {
        console.error(err)
        error.value = true
    } finally {
        loading.value = false
    }
}

const dailyForecast = computed(() => {
    if (!weather.value?.daily) return []
    const { time, temperature_2m_max, temperature_2m_min } = weather.value.daily

    return time.map((date: string, index: number) => ({
        date,
        max: temperature_2m_max[index],
        min: temperature_2m_min[index],
    }))
})

onMounted(() => {
    getWeather()
})
</script>

<template>
    <div class="container py-5">
        <div class="row mb-4">
            <div class="col">
                <h1 class="fw-bold">Weather Dashboard</h1>
                <p class="text-muted">7-day forecast overview for Buenos Aires</p>
            </div>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="text-center py-5">
            <div class="spinner-border" role="status"></div>
        </div>

        <!-- Error -->
        <div v-else-if="error" class="alert alert-danger">
            Error loading weather data.
        </div>

        <!-- Content -->
        <div v-else-if="weather">

            <!-- General Info Card -->
            <div class="card shadow-sm mb-4">
                <div class="card-body">
                    <div class="row text-center">
                        <div class="col-md-3">
                            <h6 class="text-muted">Latitude</h6>
                            <p class="fw-semibold mb-0">{{ weather.latitude }}</p>
                        </div>
                        <div class="col-md-3">
                            <h6 class="text-muted">Longitude</h6>
                            <p class="fw-semibold mb-0">{{ weather.longitude }}</p>
                        </div>
                        <div class="col-md-3">
                            <h6 class="text-muted">Timezone</h6>
                            <p class="fw-semibold mb-0">
                                {{ weather.timezone }} ({{ weather.timezone_abbreviation }})
                            </p>
                        </div>
                        <div class="col-md-3">
                            <h6 class="text-muted">Elevation</h6>
                            <p class="fw-semibold mb-0">{{ weather.elevation }} m</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Daily Cards -->
            <div class="row g-3 mb-4">
                <div v-for="day in dailyForecast" :key="day.date" class="col-12 col-md-6 col-lg-4">
                    <div class="card h-100 shadow-sm border-0">
                        <div class="card-body">
                            <h6 class="card-title fw-bold">
                                {{ new Date(day.date).toLocaleDateString() }}
                            </h6>

                            <div class="d-flex justify-content-between mt-3">
                                <span class="text-danger fw-semibold">
                                    Max: {{ day.max }} °C
                                </span>
                                <span class="text-primary fw-semibold">
                                    Min: {{ day.min }} °C
                                </span>
                            </div>

                            <div class="progress mt-3" style="height: 6px;">
                                <div class="progress-bar bg-danger" role="progressbar"
                                    :style="{ width: Math.max(day.max * 5, 5) + '%' }"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Table View -->
            <div class="card shadow-sm">
                <div class="card-header bg-light fw-semibold">
                    Detailed Forecast
                </div>
                <div class="table-responsive">
                    <table class="table table-striped align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th>Date</th>
                                <th>Max Temperature (°C)</th>
                                <th>Min Temperature (°C)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="day in dailyForecast" :key="day.date">
                                <td>{{ day.date }}</td>
                                <td class="text-danger fw-semibold">
                                    {{ day.max }} °C
                                </td>
                                <td class="text-primary fw-semibold">
                                    {{ day.min }} °C
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    </div>
</template>

<style scoped>
.card {
    border-radius: 0.75rem;
}
</style>
