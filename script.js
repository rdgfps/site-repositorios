document.addEventListener('DOMContentLoaded', () => {
    const username = 'rdgfps';
    const projectsContainer = document.getElementById('projects-container');

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&direction=desc`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Erro na requisição: ${response.status}`);
            }
            return response.json();
        })
        .then(repos => {
            const projects = repos.filter(repo => !repo.fork).slice(0, 6);

            if (projects.length === 0) {
                projectsContainer.innerHTML = '<p>Nenhum projeto público encontrado no GitHub.</p>';
                return;
            }

            projects.forEach(repo => {
                const projectCard = document.createElement('div');
                projectCard.classList.add('project-card');

                projectCard.innerHTML = `
                    <h3>${repo.name}</h3>
                    <p>${repo.description || 'Nenhuma descrição disponível.'}</p>
                    <p>Linguagem: <strong>${repo.language || 'Não especificada'}</strong></p>
                    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">Ver no GitHub</a>
                `;
                projectsContainer.appendChild(projectCard);
            });
        })
        .catch(error => {
            console.error('Erro ao buscar repositórios:', error);
            projectsContainer.innerHTML = `<p>Não foi possível carregar os projetos no momento. <br> Verifique o seu nome de usuário ou tente novamente mais tarde.</p>`;
        });
});
