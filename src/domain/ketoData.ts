// Static keto day information data
// This content is educational and non-medical as per App Store guidelines

import type { KetoDayInfo } from './entities';

export const KETO_DAYS_INFO: KetoDayInfo[] = [
    {
        day: 1,
        title: "Premier jour : le début",
        bodyChanges: "Votre corps commence à épuiser ses réserves de glycogène (sucre stocké dans les muscles et le foie).",
        energy: 'medium',
        hunger: 'high',
        mentalClarity: 'medium',
        symptoms: ['Envies de sucre possibles', 'Légère fatigue'],
        tips: ["Buvez beaucoup d'eau", "Mangez suffisamment de gras", "Ne comptez pas les calories au début"],
    },
    {
        day: 2,
        title: "Jour 2 : Transition",
        bodyChanges: "Les réserves de glycogène continuent de diminuer. Le corps cherche d'autres sources d'énergie.",
        energy: 'low',
        hunger: 'high',
        mentalClarity: 'low',
        symptoms: ['Fatigue plus marquée', 'Maux de tête possibles', 'Irritabilité'],
        tips: ["Ajoutez du sel à vos repas", "Reposez-vous si nécessaire", "C'est normal, ça va passer"],
    },
    {
        day: 3,
        title: "Jour 3 : Keto Flu possible",
        bodyChanges: "Le corps s'adapte à brûler les graisses. Perte d'eau et d'électrolytes.",
        energy: 'low',
        hunger: 'medium',
        mentalClarity: 'low',
        symptoms: ['Keto flu : fatigue, maux de tête', 'Crampes possibles', 'Nausées légères'],
        tips: ["Prenez des électrolytes (magnésium, potassium)", "Bouillon d'os recommandé", "Patience !"],
    },
    {
        day: 4,
        title: "Jour 4 : Adaptation",
        bodyChanges: "Production de cétones en augmentation. Le corps apprend à les utiliser.",
        energy: 'low',
        hunger: 'medium',
        mentalClarity: 'medium',
        symptoms: ['Symptômes du keto flu qui diminuent', 'Haleine particulière possible'],
        tips: ["Continuez les électrolytes", "Vous êtes sur la bonne voie"],
    },
    {
        day: 5,
        title: "Jour 5 : Premiers signes positifs",
        bodyChanges: "La cétose s'installe. Le cerveau commence à utiliser les cétones.",
        energy: 'medium',
        hunger: 'low',
        mentalClarity: 'medium',
        symptoms: ['Amélioration de l\'humeur', 'Moins de fringales'],
        tips: ["Vous pouvez commencer à remarquer moins de faim", "Écoutez votre corps"],
    },
    {
        day: 6,
        title: "Jour 6 : Stabilisation",
        bodyChanges: "Le métabolisme s'adapte progressivement à l'utilisation des graisses.",
        energy: 'medium',
        hunger: 'low',
        mentalClarity: 'medium',
        symptoms: ['Énergie plus stable', 'Sommeil qui peut être perturbé'],
        tips: ["Gardez une routine de sommeil", "Continuez à bien vous hydrater"],
    },
    {
        day: 7,
        title: "Jour 7 : Une semaine ! 🎉",
        bodyChanges: "Félicitations ! Votre corps est en bonne voie vers l'adaptation céto.",
        energy: 'medium',
        hunger: 'low',
        mentalClarity: 'high',
        symptoms: ['La plupart des symptômes de keto flu disparaissent', 'Plus de clarté mentale'],
        tips: ["Célébrez cette étape", "Vous pouvez perdre du poids d'eau cette première semaine"],
    },
    {
        day: 14,
        title: "Deux semaines : Adaptation avancée",
        bodyChanges: "Le corps devient plus efficace pour brûler les graisses. Énergie stable.",
        energy: 'high',
        hunger: 'low',
        mentalClarity: 'high',
        symptoms: ['Énergie constante', 'Meilleure concentration'],
        tips: ["Vous pouvez ajuster vos macros si nécessaire", "Écoutez votre faim naturelle"],
    },
    {
        day: 21,
        title: "Trois semaines : Le cap !",
        bodyChanges: "Vous êtes probablement bien adapté à la cétose.",
        energy: 'high',
        hunger: 'low',
        mentalClarity: 'high',
        symptoms: ['Énergie stable toute la journée', 'Clarté mentale optimale'],
        tips: ["On dit souvent que 21 jours font une habitude", "Bravo pour votre persévérance !"],
    },
    {
        day: 30,
        title: "Un mois : Céto-adapté ! 🏆",
        bodyChanges: "Votre corps est maintenant efficace pour utiliser les graisses comme carburant principal.",
        energy: 'high',
        hunger: 'low',
        mentalClarity: 'high',
        symptoms: ['Appétit naturellement régulé', 'Énergie soutenue'],
        tips: ["Vous pouvez maintenir ce mode de vie", "Continuez à écouter votre corps"],
    },
];

/**
 * Get keto day info for a specific day
 * Returns the closest matching day info (days are milestones, not linear)
 */
export function getKetoDayInfo(dayNumber: number): KetoDayInfo {
    // Find the exact day or the previous milestone
    const sortedDays = [...KETO_DAYS_INFO].sort((a, b) => b.day - a.day);

    for (const dayInfo of sortedDays) {
        if (dayNumber >= dayInfo.day) {
            return dayInfo;
        }
    }

    return KETO_DAYS_INFO[0]; // Default to day 1
}

// Health disclaimer - REQUIRED for App Store compliance
export const HEALTH_DISCLAIMER = `
⚠️ Avertissement important

Cette application est fournie à titre informatif et éducatif uniquement. Elle ne constitue pas un avis médical et ne remplace en aucun cas une consultation avec un professionnel de santé.

Avant de commencer tout régime alimentaire, y compris le régime cétogène, consultez votre médecin, notamment si vous :
• Êtes enceinte ou allaitez
• Avez du diabète (type 1 ou 2)
• Prenez des médicaments
• Avez des antécédents de troubles alimentaires
• Avez des problèmes rénaux ou hépatiques

Les informations sur les effets du régime cétogène sont générales et peuvent varier selon les individus. Les résultats ne sont pas garantis.

En utilisant cette application, vous acceptez de consulter un professionnel de santé pour tout conseil médical personnalisé.
`.trim();

// Keto education content for onboarding
export const KETO_EDUCATION = {
    whatIsKeto: {
        title: "Qu'est-ce que le régime cétogène ?",
        content: `Le régime cétogène (ou "keto") est un mode d'alimentation pauvre en glucides et riche en lipides. 

L'objectif est d'amener votre corps dans un état métabolique appelé "cétose", où il brûle principalement les graisses comme source d'énergie au lieu des glucides.

En pratique :
• Glucides : 5-10% des calories (environ 20-50g/jour)
• Protéines : 20-25% des calories
• Lipides : 70-75% des calories`,
    },
    benefits: {
        title: "Effets potentiels",
        content: `Les personnes qui suivent un régime cétogène rapportent souvent :

✓ Réduction de l'appétit
✓ Énergie plus stable dans la journée
✓ Meilleure clarté mentale
✓ Perte de poids (surtout au début)

Note : Ces effets varient selon les individus et ne sont pas garantis.`,
    },
    phases: {
        title: "Les phases d'adaptation",
        content: `L'adaptation au régime cétogène se fait généralement en plusieurs phases :

Jours 1-3 : Début de la transition
Votre corps épuise ses réserves de sucre.

Jours 4-7 : Keto flu possible
Période d'adaptation avec fatigue temporaire.

Jours 7-14 : Amélioration
L'énergie revient, les symptômes diminuent.

Jours 14-30 : Céto-adaptation
Votre corps devient efficace à brûler les graisses.`,
    },
};
