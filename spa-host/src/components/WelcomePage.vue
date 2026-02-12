<script setup lang="ts">
</script>

<template>
  <div class="container py-5">

    <!-- Hero -->
    <div class="row mb-5">
      <div class="col-12">
        <div class="p-5 bg-dark text-white rounded-4 shadow">
          <h1 class="fw-bold mb-3">Dashboard Demo — Arquitectura Microfrontend con single-spa</h1>
          <p class="lead mb-3">
            Este dashboard es una demostración práctica de una arquitectura basada en microfrontends
            utilizando <strong>single-spa</strong> como orquestador principal.
          </p>
          <p class="mb-0">
            Cada módulo visible en pantalla funciona como una aplicación independiente,
            desplegable y mantenible de forma aislada.
          </p>
        </div>
      </div>
    </div>

    <!-- Qué es -->
    <div class="row mb-5">
      <div class="col-lg-6 mb-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body">
            <h4 class="fw-bold mb-3">¿Qué es single-spa?</h4>
            <p>
              single-spa es un framework para construir aplicaciones frontend compuestas por múltiples
              microaplicaciones. Permite integrar distintos frameworks (Vue, React, Angular, etc.)
              dentro de una misma experiencia unificada.
            </p>
            <p class="mb-0">
              Actúa como un <strong>orquestador</strong> que carga, monta y desmonta aplicaciones
              según la ruta activa o el contexto del usuario.
            </p>
          </div>
        </div>
      </div>

      <div class="col-lg-6 mb-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body">
            <h4 class="fw-bold mb-3">¿Qué demuestra este dashboard?</h4>
            <ul class="mb-0">
              <li>Separación clara entre host y microfrontends.</li>
              <li>Despliegue independiente por equipo.</li>
              <li>Integración de múltiples dominios funcionales.</li>
              <li>Comunicación controlada entre aplicaciones.</li>
              <li>Escalabilidad horizontal del frontend.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Ventajas -->
    <div class="row mb-4">
      <div class="col-12">
        <h2 class="fw-bold mb-4">Ventajas frente a arquitecturas tradicionales</h2>
      </div>

      <div class="col-md-6 col-lg-4 mb-4">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body">
            <h5 class="fw-bold">Despliegue Independiente</h5>
            <p class="mb-0">
              Cada microfrontend puede versionarse y desplegarse sin afectar al resto del sistema,
              reduciendo riesgos y tiempos de entrega.
            </p>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4 mb-4">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body">
            <h5 class="fw-bold">Escalabilidad por Equipos</h5>
            <p class="mb-0">
              Diferentes equipos pueden trabajar en paralelo sobre dominios separados
              sin generar conflictos en un único repositorio monolítico.
            </p>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4 mb-4">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body">
            <h5 class="fw-bold">Aislamiento Tecnológico</h5>
            <p class="mb-0">
              Permite coexistencia de distintos frameworks o versiones sin necesidad
              de una migración masiva.
            </p>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4 mb-4">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body">
            <h5 class="fw-bold">Mejor Mantenibilidad</h5>
            <p class="mb-0">
              La división por dominios reduce complejidad cognitiva y facilita la evolución
              incremental del sistema.
            </p>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4 mb-4">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body">
            <h5 class="fw-bold">Carga Bajo Demanda</h5>
            <p class="mb-0">
              Las aplicaciones se cargan dinámicamente según necesidad,
              optimizando tiempos iniciales de carga.
            </p>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4 mb-4">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body">
            <h5 class="fw-bold">Menor Riesgo en Releases</h5>
            <p class="mb-0">
              Los cambios quedan encapsulados en un dominio específico,
              evitando impactos globales frecuentes.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Comparativa -->
    <div class="row mt-5">
      <div class="col-12">
        <div class="card border-0 shadow-sm">
          <div class="card-body">
            <h4 class="fw-bold mb-3">Comparación Simplificada</h4>
            <div class="table-responsive">
              <table class="table table-bordered align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th>Característica</th>
                    <th>Monolito Frontend</th>
                    <th>Microfrontend (single-spa)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Deploy</td>
                    <td>Global</td>
                    <td>Independiente</td>
                  </tr>
                  <tr>
                    <td>Escalabilidad de equipo</td>
                    <td>Limitada</td>
                    <td>Alta</td>
                  </tr>
                  <tr>
                    <td>Aislamiento de errores</td>
                    <td>Bajo</td>
                    <td>Controlado por dominio</td>
                  </tr>
                  <tr>
                    <td>Flexibilidad tecnológica</td>
                    <td>Restrictiva</td>
                    <td>Alta</td>
                  </tr>
                  <tr>
                    <td>Complejidad inicial</td>
                    <td>Baja</td>
                    <td>Media/Alta</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
h1,
h2,
h4,
h5 {
  letter-spacing: 0.3px;
}
</style>
