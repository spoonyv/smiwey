function randomSize(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function updateFacialFeatures() {
    // Eyes
    document.querySelectorAll('.eye').forEach(eye => {
        eye.style.width = `${randomSize(50, 70)}px`;
        eye.style.height = `${randomSize(50, 70)}px`;
    });

    // Eyebrows
    document.querySelectorAll('.eyebrow').forEach(eyebrow => {
        eyebrow.style.width = `${randomSize(40, 60)}px`;
        eyebrow.style.height = `${randomSize(5, 15)}px`;
    });

    // Eyelids
    document.querySelectorAll('.eyelid').forEach(eyelid => {
        eyelid.style.height = `${randomSize(30, 70)}%`;
    });

    // Eyeballs
    document.querySelectorAll('.eyeball').forEach(eyeball => {
        eyeball.style.width = `${randomSize(20, 40)}px`;
        eyeball.style.height = `${randomSize(20, 40)}px`;
    });

    // Ears
    document.querySelectorAll('.ear').forEach(ear => {
        ear.style.width = `${randomSize(20, 40)}px`;
        ear.style.height = `${randomSize(40, 60)}px`;
    });

    // Nose
    const nose = document.getElementById('nose');
    nose.style.width = `${randomSize(30, 50)}px`;
    nose.style.height = `${randomSize(30, 50)}px`;

    // Nostrils
    document.querySelectorAll('.nostril').forEach(nostril => {
        nostril.style.width = `${randomSize(5, 15)}px`;
        nostril.style.height = `${randomSize(5, 15)}px`;
    });

    // Mouth
    const mouth = document.getElementById('mouth');
    mouth.style.width = `${randomSize(100, 140)}px`;
    mouth.style.height = `${randomSize(50, 70)}px`;

    // Teeth
    const teeth = document.querySelector('.teeth');
    teeth.style.height = `${randomSize(15, 25)}px`;

    // Tongue
    const tongue = document.querySelector('.tongue');
    tongue.style.width = `${randomSize(50, 70)}px`;
    tongue.style.height = `${randomSize(20, 40)}px`;
}

setInterval(updateFacialFeatures, 500);