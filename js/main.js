let menuLinks = document.querySelectorAll('nav a')

_.each(menuLinks, function(link) {
    if (link.href == window.location.href) {
        link.className = 'active'
    }
})
