<template>
  <div>
    <header>
      <nav>
        <h1>Aktivitetsmätare</h1>
        <ul>
          <li><NuxtLink to="/">Översikt</NuxtLink></li>
          <li><NuxtLink to="/activities">Aktiviteter</NuxtLink></li>
          <li><NuxtLink to="/absences">Frånvaro</NuxtLink></li>
        </ul>
      </nav>
    </header>
    <slot />
  </div>
</template>
