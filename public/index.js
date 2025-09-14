const title = document.querySelectorAll('.container-title')
const btn = document.querySelectorAll('.btn')
const model = document.querySelectorAll('.model')


function show3d() {
    return btn.forEach((butt) => {
        butt.addEventListener('click', () => {
            title.forEach((tle) => {
                model.forEach((mdl) => {
                    if(tle.getAttribute('data-card') == butt.getAttribute('data-open') && mdl.getAttribute('data-model') == tle.getAttribute('data-card')) {
                        tle.style.visibility = 'hidden'
                        mdl.classList.remove('hidden')
                    }
                })
            })
        })
    })
}

show3d()

const closes = document.querySelectorAll('.icon')

function close3d() {
    return closes.forEach((cls) => {
        cls.addEventListener('click', () => {
            const closeId = cls.getAttribute('data-close');
            const modelEl = document.querySelector(`.model[data-models="${closeId}"]`);
            const titleEl = document.querySelector(`.container-title[data-cards="${closeId}"]`);

            if(modelEl && titleEl) {
                modelEl.classList.add('hidden');
                titleEl.style.visibility = 'visible';
            }
        })
    })
}

close3d()


