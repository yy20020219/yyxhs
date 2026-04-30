(function() {
    'use strict';

    // 模拟帖子数据
    const mockPosts = [
        {
            id: 1,
            title: '春日穿搭分享｜这件针织开衫太温柔了',
            image: 'https://picsum.photos/300/400?random=1',
            avatar: 'https://picsum.photos/40/40?random=101',
            username: '穿搭小达人',
            likes: 1234
        },
        {
            id: 2,
            title: '周末探店｜发现一家超有氛围感的咖啡馆',
            image: 'https://picsum.photos/300/450?random=2',
            avatar: 'https://picsum.photos/40/40?random=102',
            username: '美食探店君',
            likes: 856
        },
        {
            id: 3,
            title: '护肤心得｜秋冬补水这样做皮肤才不会干燥',
            image: 'https://picsum.photos/300/380?random=3',
            avatar: 'https://picsum.photos/40/40?random=103',
            username: '美妆博主',
            likes: 2341
        },
        {
            id: 4,
            title: '健身打卡｜坚持运动一个月的变化',
            image: 'https://picsum.photos/300/420?random=4',
            avatar: 'https://picsum.photos/40/40?random=104',
            username: '健身达人',
            likes: 567
        },
        {
            id: 5,
            title: '居家好物分享｜让房间颜值飙升的小物件',
            image: 'https://picsum.photos/300/390?random=5',
            avatar: 'https://picsum.photos/40/40?random=105',
            username: '生活家',
            likes: 1892
        },
        {
            id: 6,
            title: '旅行日记｜这个海岛也太美了吧',
            image: 'https://picsum.photos/300/460?random=6',
            avatar: 'https://picsum.photos/40/40?random=106',
            username: '旅行博主',
            likes: 3421
        },
        {
            id: 7,
            title: '美食教程｜在家也能做出餐厅级别的意面',
            image: 'https://picsum.photos/300/370?random=7',
            avatar: 'https://picsum.photos/40/40?random=107',
            username: '下厨小能手',
            likes: 987
        },
        {
            id: 8,
            title: '今日妆容｜日常通勤妆分享',
            image: 'https://picsum.photos/300/410?random=8',
            avatar: 'https://picsum.photos/40/40?random=108',
            username: '化妆师小美',
            likes: 1543
        },
        {
            id: 9,
            title: '职场穿搭｜干练又不失优雅的上班装',
            image: 'https://picsum.photos/300/440?random=9',
            avatar: 'https://picsum.photos/40/40?random=109',
            username: '职场穿搭',
            likes: 765
        },
        {
            id: 10,
            title: '早餐食谱｜5分钟搞定的营养早餐',
            image: 'https://picsum.photos/300/360?random=10',
            avatar: 'https://picsum.photos/40/40?random=110',
            username: '早餐分享',
            likes: 2134
        },
        {
            id: 11,
            title: '读书笔记｜最近在读的一本好书推荐',
            image: 'https://picsum.photos/300/395?random=11',
            avatar: 'https://picsum.photos/40/40?random=111',
            username: '阅读爱好者',
            likes: 432
        },
        {
            id: 12,
            title: '拍照技巧｜手机也能拍出大片感',
            image: 'https://picsum.photos/300/425?random=12',
            avatar: 'https://picsum.photos/40/40?random=112',
            username: '摄影小白',
            likes: 1876
        }
    ];

    // 额外的模拟数据，用于滚动加载
    const additionalPosts = [
        {
            id: 13,
            title: '手账分享｜我的手账排版小技巧',
            image: 'https://picsum.photos/300/385?random=13',
            avatar: 'https://picsum.photos/40/40?random=113',
            username: '手账达人',
            likes: 654
        },
        {
            id: 14,
            title: '宠物日常｜我家猫猫的可爱瞬间',
            image: 'https://picsum.photos/300/435?random=14',
            avatar: 'https://picsum.photos/40/40?random=114',
            username: '铲屎官',
            likes: 2345
        },
        {
            id: 15,
            title: '学习方法｜高效备考的几个小建议',
            image: 'https://picsum.photos/300/375?random=15',
            avatar: 'https://picsum.photos/40/40?random=115',
            username: '学霸养成',
            likes: 876
        },
        {
            id: 16,
            title: '手工DIY｜自己动手做的小饰品',
            image: 'https://picsum.photos/300/405?random=16',
            avatar: 'https://picsum.photos/40/40?random=116',
            username: '手工爱好者',
            likes: 1234
        },
        {
            id: 17,
            title: '音乐推荐｜最近单曲循环的歌',
            image: 'https://picsum.photos/300/365?random=17',
            avatar: 'https://picsum.photos/40/40?random=117',
            username: '音乐发烧友',
            likes: 543
        },
        {
            id: 18,
            title: '节日穿搭｜新年聚会穿什么',
            image: 'https://picsum.photos/300/445?random=18',
            avatar: 'https://picsum.photos/40/40?random=118',
            username: '时尚穿搭',
            likes: 1890
        },
        {
            id: 19,
            title: '甜品食谱｜超简单的杯子蛋糕',
            image: 'https://picsum.photos/300/395?random=19',
            avatar: 'https://picsum.photos/40/40?random=119',
            username: '甜品控',
            likes: 1456
        },
        {
            id: 20,
            title: '化妆教程｜新手必看的底妆技巧',
            image: 'https://picsum.photos/300/415?random=20',
            avatar: 'https://picsum.photos/40/40?random=120',
            username: '美妆教程',
            likes: 2678
        }
    ];

    // 状态管理
    const state = {
        currentCategory: 'recommend',
        currentPage: 1,
        isLoading: false,
        hasMore: true,
        posts: [],
        likedPosts: new Set()
    };

    // DOM元素
    const waterfall = document.getElementById('waterfall');
    const categoryItems = document.querySelectorAll('.category-item');
    const navItems = document.querySelectorAll('.nav-item');

    // 格式化点赞数
    function formatLikes(num) {
        if (num >= 10000) {
            return (num / 10000).toFixed(1) + 'w';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }

    // 生成卡片HTML
    function createCardElement(post) {
        const card = document.createElement('article');
        card.className = 'card';
        card.dataset.id = post.id;
        
        const isLiked = state.likedPosts.has(post.id);
        const likeCount = isLiked ? post.likes + 1 : post.likes;

        card.innerHTML = `
            <img class="card-image" src="${post.image}" alt="${post.title}" loading="lazy">
            <div class="card-content">
                <h3 class="card-title">${post.title}</h3>
                <div class="card-footer">
                    <div class="card-user">
                        <img class="card-avatar" src="${post.avatar}" alt="${post.username}">
                        <span class="card-username">${post.username}</span>
                    </div>
                    <div class="card-likes ${isLiked ? 'liked' : ''}">
                        <div class="heart-icon">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="${isLiked ? 'var(--primary-color)' : 'none'}" stroke="${isLiked ? 'var(--primary-color)' : '#999'}">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <span class="like-count">${formatLikes(likeCount)}</span>
                    </div>
                </div>
            </div>
        `;

        // 添加点击事件
        const likesContainer = card.querySelector('.card-likes');
        likesContainer.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleLike(post.id, card);
        });

        return card;
    }

    // 切换点赞状态
    function toggleLike(postId, cardElement) {
        const likesContainer = cardElement.querySelector('.card-likes');
        const likeCountEl = cardElement.querySelector('.like-count');
        const heartSvg = cardElement.querySelector('.heart-icon svg');
        
        const post = state.posts.find(p => p.id === postId);
        if (!post) return;

        if (state.likedPosts.has(postId)) {
            state.likedPosts.delete(postId);
            likesContainer.classList.remove('liked');
            heartSvg.setAttribute('fill', 'none');
            heartSvg.setAttribute('stroke', '#999');
            likeCountEl.textContent = formatLikes(post.likes);
        } else {
            state.likedPosts.add(postId);
            likesContainer.classList.add('liked');
            heartSvg.setAttribute('fill', 'var(--primary-color)');
            heartSvg.setAttribute('stroke', 'var(--primary-color)');
            likeCountEl.textContent = formatLikes(post.likes + 1);
        }
    }

    // 渲染帖子
    function renderPosts(posts, append = false) {
        if (!append) {
            waterfall.innerHTML = '';
        }

        posts.forEach((post, index) => {
            setTimeout(() => {
                const card = createCardElement(post);
                waterfall.appendChild(card);
            }, index * 50);
        });
    }

    // 加载更多帖子
    function loadMorePosts() {
        if (state.isLoading || !state.hasMore) return;

        state.isLoading = true;

        // 显示加载提示
        const loadingEl = document.createElement('div');
        loadingEl.className = 'loading-indicator';
        loadingEl.textContent = '正在加载更多...';
        waterfall.appendChild(loadingEl);

        // 模拟网络请求延迟
        setTimeout(() => {
            state.currentPage++;
            
            const allAvailablePosts = [...mockPosts, ...additionalPosts, ...additionalPosts];
            const postsPerPage = 8;
            const startIndex = (state.currentPage - 1) * postsPerPage + mockPosts.length;
            const endIndex = startIndex + postsPerPage;
            
            const newPosts = allAvailablePosts.slice(startIndex, endIndex).map((post, index) => ({
                ...post,
                id: post.id + state.currentPage * 100 + index,
                image: `${post.image}&page=${state.currentPage}&index=${index}`,
                avatar: `${post.avatar}&page=${state.currentPage}&index=${index}`
            }));

            if (newPosts.length > 0) {
                state.posts = [...state.posts, ...newPosts];
                
                // 移除加载提示
                const loadingIndicator = waterfall.querySelector('.loading-indicator');
                if (loadingIndicator) {
                    loadingIndicator.remove();
                }
                
                renderPosts(newPosts, true);
            } else {
                state.hasMore = false;
                const loadingIndicator = waterfall.querySelector('.loading-indicator');
                if (loadingIndicator) {
                    loadingIndicator.textContent = '没有更多了';
                }
            }

            state.isLoading = false;
        }, 800);
    }

    // 切换分类标签
    function switchCategory(category) {
        if (state.currentCategory === category) return;

        // 更新标签样式
        categoryItems.forEach(item => {
            if (item.dataset.category === category) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // 更新状态
        state.currentCategory = category;
        state.currentPage = 1;
        state.hasMore = true;
        state.isLoading = false;

        // 重新加载对应分类的帖子（这里简单模拟，实际项目中会请求不同分类数据）
        const shuffledPosts = [...mockPosts].sort(() => Math.random() - 0.5);
        state.posts = [...shuffledPosts];
        renderPosts(shuffledPosts);
    }

    // 切换底部导航
    function switchNav(tab) {
        navItems.forEach(item => {
            if (item.dataset.tab === tab) {
                item.classList.add('active');
            } else if (item.dataset.tab !== 'publish') {
                item.classList.remove('active');
            }
        });
    }

    // 滚动监听
    function handleScroll() {
        const scrollTop = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // 当滚动到底部200px时加载更多
        if (scrollTop + windowHeight >= documentHeight - 200) {
            loadMorePosts();
        }
    }

    // 初始化事件监听
    function initEventListeners() {
        // 分类标签点击
        categoryItems.forEach(item => {
            item.addEventListener('click', () => {
                switchCategory(item.dataset.category);
            });
        });

        // 底部导航点击
        navItems.forEach(item => {
            if (item.dataset.tab === 'publish') return;
            item.addEventListener('click', () => {
                switchNav(item.dataset.tab);
            });
        });

        // 滚动事件
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (scrollTimeout) {
                window.cancelAnimationFrame(scrollTimeout);
            }
            scrollTimeout = window.requestAnimationFrame(() => {
                handleScroll();
            });
        });

        // 搜索框聚焦效果
        const searchInput = document.querySelector('.search-input');
        const searchContainer = document.querySelector('.search-container');
        
        searchInput.addEventListener('focus', () => {
            searchContainer.style.border = '1px solid var(--primary-color)';
        });
        
        searchInput.addEventListener('blur', () => {
            searchContainer.style.border = 'none';
        });
    }

    // 初始化应用
    function init() {
        // 初始化帖子数据
        state.posts = [...mockPosts];
        
        // 渲染初始帖子
        renderPosts(mockPosts);

        // 初始化事件监听
        initEventListeners();
    }

    // 启动应用
    init();
})();
