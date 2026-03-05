export const db = {
    cartelera: [
        {
            id: 1,
            titulo: "Oppenheimer",
            descripcion: "Una película biográfica sobre J. Robert Oppenheimer, el físico teórico conocido como el 'padre de la bomba atómica'. La historia sigue su vida desde sus días como estudiante hasta su papel crucial en el Proyecto Manhattan durante la Segunda Guerra Mundial.",
            duracion: "120 minutos"
        },
        {   id: 2,
            titulo: "Barbie",
            descripcion: "Una película de comedia y fantasía que sigue las aventuras de Barbie, una muñeca icónica, mientras navega por el mundo real y enfrenta desafíos inesperados. La historia explora temas de identidad, amistad y autoaceptación.",
            duracion: "110 minutos"
        },
    ],
    sesiones: [
        {         id: 1,
            peliculaId: 1,
            fecha: "2024-07-01",
            hora: "18:00"
        },
        {         id: 2, 
            peliculaId: 2,
            fecha: "2024-07-01",
            hora: "20:00"
        },
    ]

}
