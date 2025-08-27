document.addEventListener('DOMContentLoaded', function() {
    console.log('JavaScript is working!');
    
    // Add a click handler to test interactivity
    const testDiv = document.querySelector('.test-message');
    if (testDiv) {
        testDiv.addEventListener('click', function() {
            this.style.backgroundColor = '#45a049';
            this.innerHTML = 'JavaScript is working! (Click detected)';
        });
    }
    
    // Create a dynamic element to show JS is loaded
    const jsIndicator = document.createElement('div');
    jsIndicator.className = 'js-indicator';
    jsIndicator.innerHTML = '✓ JavaScript loaded successfully';
    jsIndicator.style.cssText = 'background: #2196F3; color: white; padding: 10px; margin: 10px 0; border-radius: 5px; text-align: center;';
    document.body.appendChild(jsIndicator);
});