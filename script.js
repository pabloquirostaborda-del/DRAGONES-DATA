const faders = document.querySelectorAll('.fade');

const appearOnScroll = () => {

    faders.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            el.classList.add('show');

        }

    });

};

window.addEventListener('scroll', appearOnScroll);

appearOnScroll();

let allComments = [];

fetch('data/comments.json')

.then(response => response.json())

.then(data => {

    allComments = data;

    renderTable(allComments);

});

function renderTable(data){

    const tbody =
    document.querySelector('#commentsTable tbody');

    tbody.innerHTML = '';

    data.forEach(comment => {

        const row =
        document.createElement('tr');

        row.innerHTML = `

            <td>
                ${comment.name}
            </td>

            <td>
                ${comment.movie}
            </td>

            <td>
                ❤️ ${comment.likes}
            </td>

            <td class="comment-cell">
                ${comment.comment}
            </td>

            <td>

                <a href="${comment.url}"
                   target="_blank">

                    Ver

                </a>

            </td>

        `;

        tbody.appendChild(row);

    });

}

const movieFilter =
document.getElementById('movieFilter');

movieFilter.addEventListener('change', filterData);

const searchInput =
document.getElementById('searchInput');

searchInput.addEventListener('input', filterData);

function filterData(){

    const movie =
    movieFilter.value;

    const search =
    searchInput.value.toLowerCase();

    const filtered =
    allComments.filter(comment => {

        const matchMovie =
        movie === 'all'
        ||
        comment.movie === movie;

        const matchSearch =
        comment.comment
        .toLowerCase()
        .includes(search);

        return matchMovie && matchSearch;

    });

    renderTable(filtered);

}