import { RaceMode, NarrativeSection } from './types';

export const COLORS = {
  RED: '#E8001C',
  GOLD: '#F5C518',
  BLACK: '#0A0A0A',
  CHARCOAL: '#1C1C1C',
};

export const NARRATIVE_CONTENT: NarrativeSection[] = [
  {
    id: 'inicio',
    title: 'O Início',
    description: 'Desde pequeno, a paixão pela velocidade corria nas veias. Cada curva, cada som de motor era uma promessa do que estava por vir.',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ugjqfZTVAZylrppOqgLxlHQed1kbH6QZRQ4VYT4kZS_vdsHjiFR6OFlZ0U7ql-h3u416_ytb_f3wJi4Qhe7pV_URu8JWiDj8lhaMaOttIMeqEEhRXoGMPWE35HMpe5OQB1mGZfdotH8yv_oWy4-vNMIeWFffiQ1H6u1O55lrZHh4-8k61VRoybnnuBzU4LkbCAlX-4T1QR45m6mjoSfBsoShgHZXaSk-_0d3O74BzhmCbfw62VseNok7JACfWzISTca5w1g2DTWzg',
    metric: 'TEMPO DE VOLTA INICIAL',
    metricValue: '1:45.3',
    metricIcon: 'timer',
  },
  {
    id: 'evolucao',
    title: 'A Evolução',
    description: 'Treino após treino, a técnica se aperfeiçoava. O que era sonho começou a se tornar realidade em cada ultrapassagem.',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uhklwD8ecmDBRUh7eStdw9n2SIN-wYqdfJahqEhvRd5AsGeiRq3Zrla63O89PeFVBEs7YNjPHC1tAdV5qLtbUlsMJBN8MMLIuEAi4SHKLGG050x56LYWiFttxjxrRLEdH4Evndno8Y79MZT6hsFUKrMDk7ZaxN4-NbvuB1HyOWcbsw6ixyDSz_3CULsSWG7OKR8tfZ3GCFp6_zgKfAuLi_59DsFOrWcVd3kGsFH0EUsSKQ7eiNR_7KdnaMydVAZeC998vywOWiQTw',
    metric: 'EVOLUÇÃO DE DESEMPENHO',
    metricValue: '+34%',
    metricIcon: 'trending_up',
  },
];

export const IMAGES = {
  HERO: 'https://lh3.googleusercontent.com/aida/ADBb0ujd4_pwD5EGuYTN35Gm1wFdw3ZNDOX33B8LFrratSgPSK-mdMNLZZ9edz0st9MiDMtaEkXN9JFPMZ92uW8MEvKR-qkYc37z4phlxi_nLoe5huNELE6_Twl3YWltKZ8X8wIcQgCYXIrsQOHsg5lKqzSe9SY3fDF6yyG1nA6Dq8UPJnynO7K1VrNepOk-XAfNZAT0aAZ6aNvR5yzPmj4tUm2VXYRd4Q5HZcJecvyJHfEL6rg6bOVtrfzHp7RxmT4wY7z-OKt-C_QVZA',
  FINALE: 'https://lh3.googleusercontent.com/aida/ADBb0ujNVHxYBGuTVdFFO2UacN1ac0OSxgmZohSMV-UWMt_e3zboUv7ZhhI_XMfGXbEeNyIcmFfbzkS7jhbfY3ApXXCH6ubpWb917MPAs_YyQ3aWOkyG4iqBZ6WJWA_VDL1yqNhb61xn91p34OkMyP1F6jJok8EuBhZo6qH0fvyWXvj6xrA97fIgh3j77t_Iqbmj3svLx4lT0Koi-K27aXtbhnOEH2mOjxbtCvb4ZBbon9TJiFvZSl8-mUdRcfNgE6pDxIDcJzA_Ezlb',
};
