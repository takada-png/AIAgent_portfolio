// Supabase設定
const SUPABASE_URL = 'https://vywneifnokyxqdsqzlyr.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5d25laWZub2t5eHFkc3F6bHlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk1NjI3ODYsImV4cCI6MjA4NTEzODc4Nn0.mVgiC_ngUYYdXxQkQY9OeC8Amnmy03Bsq63UTaiZrG4';

// スムーススクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// プロジェクトデータを取得して表示
async function fetchProjects() {
    const projectsGrid = document.getElementById('projects-grid');

    try {
        // Supabase REST APIからデータを取得
        const response = await fetch(`${SUPABASE_URL}/rest/v1/portfolio_20260128?select=*&order=no.asc`, {
            headers: {
                'apikey': SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const projects = await response.json();

        // プロジェクトカードを作成
        projectsGrid.innerHTML = '';

        if (projects.length === 0) {
            projectsGrid.innerHTML = '<p class="loading">プロジェクトが見つかりませんでした。</p>';
            return;
        }

        projects.forEach((project, index) => {
            const card = createProjectCard(project, index);
            projectsGrid.appendChild(card);
        });

    } catch (error) {
        console.error('Error fetching projects:', error);
        projectsGrid.innerHTML = `
            <div class="error">
                <p>プロジェクトの読み込みに失敗しました。</p>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">エラー: ${error.message}</p>
            </div>
        `;
    }
}

// プロジェクトカードを作成
function createProjectCard(project, index) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.style.animationDelay = `${index * 0.1}s`;

    // 技術タグを分割して処理
    const technologies = project.technologies
        ? project.technologies.split(/[\n,]/).map(tech => tech.trim()).filter(tech => tech)
        : [];

    card.innerHTML = `
        <div class="project-header">
            <div class="project-number">Project #${project.no}</div>
            <h3 class="project-name">${escapeHtml(project.project_name)}</h3>
            <div class="project-period">${escapeHtml(project.period)}</div>
        </div>
        <div class="project-body">
            <p class="project-overview">${escapeHtml(project.overview)}</p>

            <div class="project-section">
                <h4>使用技術</h4>
                <div class="project-technologies">
                    ${technologies.map(tech => `<span class="tech-badge">${escapeHtml(tech)}</span>`).join('')}
                </div>
            </div>

            <div class="project-section">
                <h4>担当役割</h4>
                <p>${escapeHtml(project.role)}</p>
            </div>

            <div class="project-section">
                <h4>チーム規模</h4>
                <p>${escapeHtml(project.team_size)}</p>
            </div>

            <div class="project-section">
                <h4>成果・成果物</h4>
                <p>${escapeHtml(project.achievements)}</p>
            </div>
        </div>
    `;

    return card;
}

// HTMLエスケープ関数（XSS対策）
function escapeHtml(text) {
    if (!text) return '';
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.toString().replace(/[&<>"']/g, m => map[m]);
}

// ページ読み込み時に実行
document.addEventListener('DOMContentLoaded', () => {
    fetchProjects();

    // スクロールアニメーション
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // セクションにアニメーション適用
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
});

// ナビゲーションのアクティブ状態を管理
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-menu a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
