<template>
  <svg
    class="logo-fallback"
    viewBox="90 40 610 490"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="label"
  >
    <g
      stroke="#C4A46C"
      stroke-width="5"
      stroke-linejoin="round"
      stroke-linecap="round"
      paint-order="fill stroke"
    >
      <polygon points="318,68 280.2,145.8 341.1,134.0" fill="#E8D9B8" />
      <polygon points="318,68 341.1,134.0 280.2,145.8" fill="#E8D9B8" />
      <polygon points="280.2,145.8 341.1,134.0 313.5,187.9" fill="#EDC6D2" />
      <polygon points="341.1,134.0 364.2,199.9 313.5,187.9" fill="#D2B889" />
      <polygon points="280.2,145.8 238.2,232.2 313.5,187.9" fill="#C5E2EA" />
      <polygon points="238.2,232.2 313.5,187.9 252.8,300.4" fill="#D9A3B6" />
      <polygon points="313.5,187.9 364.2,199.9 386,262" fill="#8FBFD0" />
      <polygon points="313.5,187.9 386,262 252.8,300.4" fill="#C5E2EA" />
      <polygon points="238.2,232.2 196.2,318.6 252.8,300.4" fill="#EDC6D2" />
      <polygon points="196.2,318.6 150.0,413.6 252.8,300.4" fill="#D9A3B6" />
      <polygon points="252.8,300.4 386,262 285.9,347.7" fill="#1A2028" />
      <polygon points="252.8,300.4 285.9,347.7 191.4,428.6" fill="#2A323C" />
      <polygon points="150.0,413.6 108,500 191.4,428.6" fill="#C4849C" />
      <polygon points="150.0,413.6 252.8,300.4 191.4,428.6" fill="#6A9DB3" />
      <polygon points="108,500 191.4,428.6 285.9,347.7" fill="#8FBFD0" />
      <polygon points="678,52 584.6,119.2 646.0,134.1" fill="#E8D9B8" />
      <polygon points="646.0,134.1 584.6,119.2 558.4,180.3" fill="#EDC6D2" />
      <polygon points="584.6,119.2 485.3,190.6 558.4,180.3" fill="#D2B889" />
      <polygon points="646.0,134.1 610.4,225.3 558.4,180.3" fill="#C5E2EA" />
      <polygon points="610.4,225.3 558.4,180.3 519.9,298.9" fill="#D9A3B6" />
      <polygon points="558.4,180.3 485.3,190.6 386,262" fill="#8FBFD0" />
      <polygon points="558.4,180.3 386,262 519.9,298.9" fill="#C5E2EA" />
      <polygon points="610.4,225.3 574.8,316.5 519.9,298.9" fill="#EDC6D2" />
      <polygon points="574.8,316.5 535.6,416.8 519.9,298.9" fill="#D9A3B6" />
      <polygon points="519.9,298.9 386,262 427.0,350.6" fill="#1A2028" />
      <polygon points="519.9,298.9 427.0,350.6 465.8,434.2" fill="#2A323C" />
      <polygon points="535.6,416.8 500,508 465.8,434.2" fill="#C4849C" />
      <polygon points="535.6,416.8 519.9,298.9 465.8,434.2" fill="#6A9DB3" />
      <polygon points="500,508 465.8,434.2 427.0,350.6" fill="#8FBFD0" />
    </g>
  </svg>
</template>

<script>
export default {
  name: "LogoMark",
  computed: {
    label() {
      return this.site.companyName;
    },
  },
};
</script>
