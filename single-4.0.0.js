(function () {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('refer')) {
    const referValue = urlParams.get('refer');
    localStorage.setItem('refer', referValue);
    console.log("Refer saved:", referValue);
  }
})();

class dsAlert {
    constructor() {
		this.icons = {
		  success: `
			<svg width="22" viewBox="0 0 24 24" fill="none" stroke="#2f855a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
			  <path d="M20 6L9 17l-5-5"/>
			</svg>`,

		  error: `
			<svg width="22" viewBox="0 0 24 24" fill="none" stroke="#c53030" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
			  <circle cx="12" cy="12" r="10"></circle>
			  <line x1="15" y1="9" x2="9" y2="15"></line>
			  <line x1="9" y1="9" x2="15" y2="15"></line>
			</svg>`,

		  warning: `
			<svg width="22" viewBox="0 0 24 24" fill="none" stroke="#b7791f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
			  <path d="M10.29 3.86l-8 14A1 1 0 003 19h18a1 1 0 00.86-1.5l-8-14a1 1 0 00-1.72 0z"></path>
			  <line x1="12" y1="9" x2="12" y2="13"></line>
			  <line x1="12" y1="17" x2="12.01" y2="17"></line>
			</svg>`,
			
		question:`❓`,

		  info: `
			<svg width="22" viewBox="0 0 24 24" fill="none" stroke="#2b6cb0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
			  <circle cx="12" cy="12" r="10"></circle>
			  <line x1="12" y1="16" x2="12" y2="12"></line>
			  <line x1="12" y1="8" x2="12.01" y2="8"></line>
			</svg>`
		};
        this.gradients = {
			  success: "linear-gradient(135deg,#d4f7df,#b3f0c5)",
			  error: "linear-gradient(135deg,#ffd4d4,#ffb3b3)",
			  warning: "linear-gradient(135deg,#fff2d4,#ffe3b3)",
			  info: "linear-gradient(135deg,#d4e7ff,#c2dbff)"
		};
        this.alertShown = false;
        this.currentResolve = null;
        this.initStyles();
        this.types = {
            success: {
                icon: '✅',
                bgColor: 'linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)',
                btnColor: 'linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)',
                defaultTitle: 'Success'
            },
            error: {
                icon: '❌',
                bgColor: 'linear-gradient(135deg, #f44336 0%, #c62828 100%)',
                btnColor: 'linear-gradient(135deg, #f44336 0%, #c62828 100%)',
                defaultTitle: 'Error'
            },
            warning: {
                icon: '⚠️',
                bgColor: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
                btnColor: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
                defaultTitle: 'Warning'
            },
            info: {
                icon: 'ℹ️',
                bgColor: 'linear-gradient(135deg, #2196F3 0%, #0D47A1 100%)',
                btnColor: 'linear-gradient(135deg, #2196F3 0%, #0D47A1 100%)',
                defaultTitle: 'Information'
            },
            question: {
                icon: '❓',
                bgColor: 'linear-gradient(135deg, #9C27B0 0%, #6A1B9A 100%)',
                btnColor: 'linear-gradient(135deg, #9C27B0 0%, #6A1B9A 100%)',
                defaultTitle: 'Confirm'
            }
        };
    }
    // inside class
    initStyles() {
        // Remove any existing style element
        const existingStyle = document.getElementById('dsalert-styles');
        if (existingStyle) existingStyle.remove();

        // Create and inject styles
        const style = document.createElement('style');
        style.id = 'dsalert-styles';
        style.textContent = `
            .dsalert-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.7);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                opacity: 0;
                animation: dsalertFadeIn 0.3s ease forwards;
                backdrop-filter: blur(3px);
            }
            
            .dsalert-box {
                /*background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);*/
                background: linear-gradient(135deg,#d4f7df,#b3f0c5);
                border-radius: 20px;
                width: 90%;
                max-width: 400px;
                overflow: hidden;
                box-shadow: 0 20px 60px rgba(0,0,0,0.4);
                transform: scale(0.8) translateY(-50px);
                animation: dsalertPopIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards 0.1s;
                /*border: 1px solid rgba(255,255,255,0.2);*/
            }
            
            .dsalert-header {
                padding: 10px;
                text-align: center;
                position: relative;
                overflow: hidden;
                color: white;
            }
            
            .dsalert-title {
                font-size: 24px;
                font-weight: 600;
                margin: 0;
                position: relative;
                z-index: 1;
                font-family: 'Segoe UI', Arial, sans-serif;
            }
            
            .dsalert-body {
                padding: 20px 10px;
                text-align: center;
                font-size: 18px;
                color: #333;
                line-height: 1.5;
                font-family: 'Segoe UI', Arial, sans-serif;
            }
            
            .dsalert-body img {
                max-width: 100%;
                max-height: 200px;
                border-radius: 10px;
                margin-bottom: 15px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            }
            
			.dsalert-buttons {
				  text-align: center;
				  padding: 0 20px 25px 20px;
				  width: 100%;
				  margin: auto;
				}
            .dsalert-btn {
                flex: 1;
                padding: 12px;
                border: none;
                border-radius: 5px;
                /*font-size: 16px;*/
				font-size: clamp(0.8rem, 1vw, 2rem);
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                font-family: 'Segoe UI', Arial, sans-serif;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                position: relative;
                overflow: hidden;
                color: white;
				display: inline-block;
				margin: 0 6px;
				min-width: 70px;
            }
            
            .dsalert-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            }
            
            .dsalert-btn:active {
                transform: translateY(0);
            }
            
            .dsalert-btn-yes {
                background: linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%);
            }
            
            .dsalert-btn-yes:hover {
                background: linear-gradient(135deg, #43A047 0%, #1B5E20 100%);
            }
            
            .dsalert-btn-no {
                background: linear-gradient(135deg, #f44336 0%, #c62828 100%);
            }
            
            .dsalert-btn-no:hover {
                background: linear-gradient(135deg, #e53935 0%, #b71c1c 100%);
            }
            
            .dsalert-btn-ok {
                background: linear-gradient(135deg, #2196F3 0%, #0D47A1 100%);
            }
            
            .dsalert-btn-ok:hover {
                background: linear-gradient(135deg, #1E88E5 0%, #0D47A1 100%);
            }
            
            .dsalert-btn-cancel {
                background: linear-gradient(135deg, #757575 0%, #424242 100%);
            }
            
            .dsalert-btn-cancel:hover {
                background: linear-gradient(135deg, #616161 0%, #212121 100%);
            }
            
            .dsalert-icon {
                font-size: 30px;
                margin-bottom: 0px;
                animation: dsalertIconBounce 0.6s ease;
                display: inline-block;
            }
            
            @keyframes dsalertFadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes dsalertPopIn {
                from { 
                    transform: scale(0.8) translateY(-50px);
                    opacity: 0;
                }
                to { 
                    transform: scale(1) translateY(0);
                    opacity: 1;
                }
            }
            
            @keyframes dsalertPopOut {
                from { 
                    transform: scale(1) translateY(0);
                    opacity: 1;
                }
                to { 
                    transform: scale(0.8) translateY(-50px);
                    opacity: 0;
                }
            }
            
            @keyframes dsalertIconBounce {
                0% { transform: scale(0); }
                60% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
            
            .dsalert-icon-shake {
                animation: dsalertIconShake 0.5s ease;
            }
            
            @keyframes dsalertIconShake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
            
            .dsalert-closing {
                animation: dsalertPopOut 0.3s ease forwards !important;
            }
            
            @media (max-width: 480px) {
                .dsalert-box {
                    width: 90%;
                    border-radius: 10px;
                }
                
                .dsalert-title {
                    font-size: 16px;
                }
                
                .dsalert-body {
                    font-size: 14px;
                    padding: 20px 15px;
                }
				
                .dsalert-buttons {
				  text-align: center;
				  padding: 0 20px 25px 0px;
				  width: 100%;
				  margin: auto;
				}

				.dsalert-btn {
				  display: inline-block;
				  margin: 0 6px;
				  min-width: 70px;
				  padding: 16px 24px;
				}
                /*.dsalert-buttons {
                    flex-direction: column;
                    gap: 5px;
                    padding: 0 75px 20px 75px;
                }*/
                
                .dsalert-btn {
                    padding: 5px;
                }
                
                .dsalert-icon {
                    font-size: 30px;
                }
            }
        `;
        document.head.appendChild(style);
    }
    // inside class
    show(message, options = {}) {
        if (this.alertShown) return Promise.reject("Alert already showing");
        this.alertShown = true;

        return new Promise((resolve) => {
            this.currentResolve = resolve;

            // Extract options
            const {
                type = 'info',
                title = null,
                showButtons = true,
                buttons = [],
                imageUrl = null,
                html = false,
                autoClose = false,
                closeTime = 3000
            } = options;

            // Get type configuration
            const typeConfig = this.types[type] || this.types.info;
            const alertTitle = title || typeConfig.defaultTitle;

            // Create overlay
            const overlay = document.createElement('div');
            overlay.className = 'dsalert-overlay';
            
            // Create alert box
            const alertBox = document.createElement('div');
            alertBox.className = 'dsalert-box';
			//alertBox.id = 'dsalert-box';
			alertBox.style.background = this.gradients[type];
            
			
            // Create header with type-based background
            const header = document.createElement('div');
            header.className = 'dsalert-header';
            header.style.background = typeConfig.bgColor;
            
			const titleEl = document.createElement('h2');
            titleEl.className = 'dsalert-title';
            titleEl.textContent = alertTitle;
			//titleEl.innerHTML = `${this.icons[type]} ${alertTitle}`;
            
            header.appendChild(titleEl);
            
            // Create body
            const body = document.createElement('div');
            body.className = 'dsalert-body';
            
            // Add icon
            const icon = document.createElement('div');
            icon.className = 'dsalert-icon';
            //if (type === 'error') {     icon.classList.add('dsalert-icon-shake');       }
            icon.innerHTML = typeConfig.icon;
            
            body.appendChild(icon);
            
            // Add message or HTML
            if (html) {
                const htmlContainer = document.createElement('div');
                htmlContainer.innerHTML = message;
                body.appendChild(htmlContainer);
            } else if (imageUrl) {
                const img = document.createElement('img');
                img.src = imageUrl;
                img.alt = 'Alert Image';
                img.onload = () => {
                    img.style.animation = 'dsalertPopIn 0.3s ease';
                };
                body.appendChild(img);
                
                if (message) {
                    const messageEl = document.createElement('div');
                    messageEl.textContent = message;
                    messageEl.style.marginTop = '15px';
                    body.appendChild(messageEl);
                }
            } else {
                const messageEl = document.createElement('div');
                messageEl.textContent = message;
				//messageEl.innerHTML = `${this.icons[type]} ${message}`;
                body.appendChild(messageEl);
            }
            
            // Create buttons container
            const buttonsContainer = document.createElement('div');
            buttonsContainer.className = 'dsalert-buttons';
            
            // Add buttons based on type
            if (showButtons) {
                if (buttons.length > 0) {
                    // Custom buttons
                    buttons.forEach(btn => {
                        const button = document.createElement('button');
                        button.className = `dsalert-btn dsalert-btn-${btn.type || 'ok'}`;
                        button.textContent = btn.text;
                        button.onclick = () => this.closeAlert(alertBox, overlay, btn.value || btn.text.toLowerCase());
                        buttonsContainer.appendChild(button);
                    });
                } else if (type === 'question') {
                    // Yes/No/Cancel for question type
                    const yesBtn = this.createButton('Yes', 'yes', alertBox, overlay, 'yes');
                    const noBtn = this.createButton('No', 'no', alertBox, overlay, 'no');
                    const cancelBtn = this.createButton('Cancel', 'cancel', alertBox, overlay, 'cancel');
                    
                    buttonsContainer.appendChild(yesBtn);
                    buttonsContainer.appendChild(noBtn);
                    //buttonsContainer.appendChild(cancelBtn);
                } else {
                    // OK button for other types
                    const okBtn = this.createButton('OK', 'ok', alertBox, overlay, 'ok');
                    buttonsContainer.appendChild(okBtn);
                }
            }
            
            // Assemble alert box
            alertBox.appendChild(header);
            alertBox.appendChild(body);
            if (showButtons) {
                alertBox.appendChild(buttonsContainer);
            }
            
            // Add to overlay
            overlay.appendChild(alertBox);
            
            // Add to document
            document.body.appendChild(overlay);
            
            // Close on overlay click (only if not question type)
            if (type !== 'question') {
                overlay.onclick = (e) => {
                    if (e.target === overlay) {
                        this.closeAlert(alertBox, overlay, 'cancel');
                    }
                };
            }
            
            // Auto close if enabled
            if (autoClose && showButtons) {
                setTimeout(() => {
                    this.closeAlert(alertBox, overlay, 'auto_close');
                }, closeTime);
            }
        });
    }
    //inside class
    createButton(text, type, alertBox, overlay, returnValue) {
        const button = document.createElement('button');
        button.className = `dsalert-btn dsalert-btn-${type}`;
        button.textContent = text;
        button.onclick = () => this.closeAlert(alertBox, overlay, returnValue);
        return button;
    }
    // inside class
    closeAlert(alertBox, overlay, value) {
        alertBox.classList.add('dsalert-closing');
        
        setTimeout(() => {
            if (overlay && overlay.parentNode) {
                document.body.removeChild(overlay);
            }
            this.alertShown = false;
            if (this.currentResolve) {
                this.currentResolve(value);
                this.currentResolve = null;
            }
        }, 300);
    }

    // Shortcut methods for different alert types inside class
    success(message, title = null, options = {}) {
        return this.show(message, { ...options, type: 'success', title });
    }

    error(message, title = null, options = {}) {
        return this.show(message, { ...options, type: 'error', title });
    }

    warning(message, title = null, options = {}) {
        return this.show(message, { ...options, type: 'warning', title });
    }

    info(message, title = null, options = {}) {
        return this.show(message, { ...options, type: 'info', title });
    }

    question(message, title = null, options = {}) {
        return this.show(message, { ...options, type: 'question', title });
    }

    image(message, imageUrl, title = null, options = {}) {
        return this.show(message, { ...options, type: 'info', title, imageUrl });
    }

    html(htmlContent, title = null, options = {}) {
        return this.show(htmlContent, { ...options, type: 'info', title, html: true });
    }
    // class close here 
}

const alertInstance = new dsAlert();
window.dsAlert = alertInstance;  // window.dsAlert के रूप में
dsAlert = alertInstance;         // dsAlert के रूप में (global variable)

function dailog(params) {
    // 👉 If params is string → treat as error message
    if (typeof params === 'string') {	return dsAlert.error(params, 'Error');		}

    // 👉 If params is array → [message, title, status]
    if (Array.isArray(params)) {
            const [message, title = 'Alert', status = 'error'] = params;
            return dsAlert[status]?.(message, title) || dsAlert.error(message, title);
    }

    // 👉 Must be object
    if (!params || typeof params !== 'object') {
            return dsAlert.info('Invalid parameters provided', 'Alert');
    }

    const { status = 'info', message = '', msg = '', title = 'Alert' } = params;

    //const joinWithSpace = (...parts) =>    parts.flat().filter(Boolean).join(' ');	
    //const finalMessage = `${message} ${msg}`.trim();
    //const finalMessage = joinWithSpace(message, msg);

    const finalMessage = [message, msg].flat().filter(Boolean).join(' ');
    dsAlert[status]?.(finalMessage || 'No message provided', title);
}


// video modal code start here
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('view-video')) {
        e.preventDefault();
        showVideoModal(e.target.currentSrc || e.target.src);
    }
});

function showVideoModal(videoUrl) {

    // Remove existing modal
    const existing = document.querySelector('.video-modal-overlay');
    if (existing) existing.remove();

    // Add CSS once
    if (!document.getElementById('video-modal-style')) {

        const style = document.createElement('style');
        style.id = 'video-modal-style';

        style.textContent = `
        .video-modal-overlay{
            position:fixed;
            top:0;
            left:0;
            width:100%;
            height:100%;
            background:rgba(0,0,0,0.9);
            display:flex;
            justify-content:center;
            align-items:center;
            z-index:999999;
        }

        .video-modal-content{
            position:relative;
            width:90%;
            max-width:1000px;
            background:#000;
            border-radius:10px;
            overflow:hidden;
        }

        .video-modal-content video{
            width:100%;
            height:auto;
            max-height:90vh;
            background:#000;
        }

        .video-modal-close{
            position:absolute;
            top:10px;
            right:15px;
            color:#fff;
            font-size:35px;
            cursor:pointer;
            z-index:2;
        }

        .fullscreen-btn{
            position:absolute;
            bottom:15px;
            right:15px;
            z-index:2;
            background:rgba(255,255,255,0.2);
            color:#fff;
            border:none;
            padding:8px 12px;
            border-radius:5px;
            cursor:pointer;
        }
        `;

        document.head.appendChild(style);
    }

    // Overlay
    const overlay = document.createElement('div');
    overlay.className = 'video-modal-overlay';

    // Modal
    const modal = document.createElement('div');
    modal.className = 'video-modal-content';

    // Close button
    const closeBtn = document.createElement('span');
    closeBtn.className = 'video-modal-close';
    closeBtn.innerHTML = '&times;';

    // Video
    const video = document.createElement('video');
    video.src = videoUrl;
    video.controls = true;
    video.autoplay = true;

    // Fullscreen button
    const fullscreenBtn = document.createElement('button');
    fullscreenBtn.className = 'fullscreen-btn';
    fullscreenBtn.innerText = 'Fullscreen';

    fullscreenBtn.onclick = function () {

        if (video.requestFullscreen) {
            video.requestFullscreen();
        } 
        else if (video.webkitRequestFullscreen) {
            video.webkitRequestFullscreen();
        } 
        else if (video.msRequestFullscreen) {
            video.msRequestFullscreen();
        }
    };

    // Close function
    function closeModal() {
        video.pause();
        overlay.remove();
    }

    closeBtn.onclick = closeModal;

    // ESC key close
    document.addEventListener('keydown', function escHandler(ev){
        if(ev.key === 'Escape'){
            closeModal();
            document.removeEventListener('keydown', escHandler);
        }
    });

    // Outside click close
    overlay.addEventListener('click', function(ev){
        if(!modal.contains(ev.target)){
            closeModal();
        }
    });

    // Append
    modal.appendChild(closeBtn);
    modal.appendChild(video);
    modal.appendChild(fullscreenBtn);

    overlay.appendChild(modal);

    document.body.appendChild(overlay);
}

// image modal code start here
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('view-image')) {
    showImageModal(e.target.src);
  }
});

function showImageModal(imageUrl) {
    // Remove existing modal if open
    const existing = document.querySelector('.image-modal-overlay');
    if (existing) {		existing.remove();	}
    // Inject styles only once
    if (!document.getElementById('image-modal-style')) {
            const style = document.createElement('style');
            style.id = 'image-modal-style';
            style.textContent = `
   .image-modal-overlay {
     position: fixed;
     top: 0; left: 0;
     width: 100%; height: 100%;
     background: rgba(0,0,0,0.8);
     display: flex;
     justify-content: center;
     align-items: center;
     z-index: 99999;
     animation: fadeInOverlay 0.3s ease-in-out;
   }

   .image-modal-content {
     position: relative;
     background: #fff;
     padding: 8px;
     border-radius: 8px;
     max-width: 90%;
     max-height: 90%;
     box-shadow: 0 0 15px rgba(0,0,0,0.3);
     animation: fadeInModal 0.4s ease-in-out;
   }

   .image-modal-content img {
     max-width: 100%;
     max-height: 80vh;
     border-radius: 5px;
   }

   .image-modal-close {
     position: absolute;
     top: 5px;
     right: 10px;
     font-size: 24px;
     font-weight: bold;
     color: #333;
     cursor: pointer;
   }

   @keyframes fadeInOverlay {
     from { opacity: 0; }
     to { opacity: 1; }
   }

   @keyframes fadeInModal {
     from { transform: scale(0.9); opacity: 0; }
     to { transform: scale(1); opacity: 1; }
   }
 `;
    document.head.appendChild(style);
}

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'image-modal-overlay';

    // Create modal box
    const modal = document.createElement('div');
    modal.className = 'image-modal-content';

    // Close button
    const closeBtn = document.createElement('span');
    closeBtn.className = 'image-modal-close';
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = () => overlay.remove();

    // Image
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = 'Preview';

    // Append
    modal.appendChild(closeBtn);
    modal.appendChild(img);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Close on outside click
    overlay.addEventListener('click', function (e) {
        if (!modal.contains(e.target)) {    overlay.remove();    }
    });
}

// toast lib code start here
(function (root, $, undefined) {
  const toastLib = {};

  toastLib.showToast = function (options) {
    const settings = Object.assign({
      message: "Message Content",
      status: "info", // success, error, warning, info
      duration: 4000,
      reload: false,
      url: null,
      position: "top-right"
    }, options);
	
	// If options has `msg`, assign it to `message` 
	if (options && options.msg) { settings.message = options.msg; }
	
    const toastId = "toast_" + Date.now();

    // ------------------------------
    // SVG icons (modern look)
    // ------------------------------
    const icons = {
        success: `
              <svg width="22" viewBox="0 0 24 24" fill="none" stroke="#2f855a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6L9 17l-5-5"/>
              </svg>`,

        error: `
              <svg width="22" viewBox="0 0 24 24" fill="none" stroke="#c53030" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
              </svg>`,

        warning: `
              <svg width="22" viewBox="0 0 24 24" fill="none" stroke="#b7791f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10.29 3.86l-8 14A1 1 0 003 19h18a1 1 0 00.86-1.5l-8-14a1 1 0 00-1.72 0z"></path>
                <line x1="12" y1="9" x2="12" y2="13"></line>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>`,

        info: `
              <svg width="22" viewBox="0 0 24 24" fill="none" stroke="#2b6cb0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>`
      };


    const gradients = {
      success: "linear-gradient(135deg,#d4f7df,#b3f0c5)",
      error: "linear-gradient(135deg,#ffd4d4,#ffb3b3)",
      warning: "linear-gradient(135deg,#fff2d4,#ffe3b3)",
      info: "linear-gradient(135deg,#d4e7ff,#c2dbff)"
    };

    // POSITIONING
    let pos = settings.position.toLowerCase();
    const validPos = ["top-left", "top-right", "bottom-left", "bottom-right", "center"];
    if (!validPos.includes(pos)) pos = "top-right";

    let container = document.querySelector(`.toast-container.${pos}`);
    if (!container) {
      container = document.createElement("div");
      container.className = `toast-container ${pos}`;
      container.style.position = "fixed";
      container.style.zIndex = "9999";
      container.style.display = "flex";
      container.style.flexDirection = "column";
      container.style.gap = "12px";
      container.style.padding = "10px";

      if (pos === "center") {
        container.style.left = "50%";
        container.style.top = "50%";
        container.style.transform = "translate(-50%,-50%)";
        container.style.alignItems = "center";
      } else {
        container.style[pos.includes("bottom") ? "bottom" : "top"] = "20px";
        container.style[pos.includes("right") ? "right" : "left"] = "20px";
      }

      document.body.appendChild(container);
    }

    // ------------------------------
    // Toast Box UI
    // ------------------------------
    const toast = document.createElement("div");
    toast.id = toastId;
    toast.className = "toast-item";
    toast.style.minWidth = "300px";
    toast.style.maxWidth = "350px";
    toast.style.padding = "15px 20px";
    toast.style.borderRadius = "14px";
    toast.style.display = "flex";
    toast.style.alignItems = "center";
    toast.style.gap = "14px";
    toast.style.background = gradients[settings.status];
    toast.style.backdropFilter = "blur(18px)";
    toast.style.boxShadow = "0px 4px 15px rgba(0,0,0,0.15)";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-20px)";
    toast.style.transition = "all .45s ease";

    toast.innerHTML = `
      <div class="toast-icon">${icons[settings.status]}</div>
      <div class="toast-message" style="flex:1;color:#333;font-size:15px;font-weight:500;">
        ${settings.message}
      </div>
      <div class="toast-close" style="cursor:pointer;font-size:18px;color:#555;">
        &times;
      </div>
    `;

    container.appendChild(toast);

    // fade + slide in animation
    setTimeout(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
    }, 50);

    // close button action
    toast.querySelector(".toast-close").onclick = () => removeToast(toast, container);

    // auto remove
    setTimeout(() => removeToast(toast, container), settings.duration);

    // reload or redirect
    if (settings.reload) setTimeout(() => location.reload(), settings.duration + 500);
    if (settings.url) setTimeout(() => location.href = settings.url, settings.duration + 500);
  };

  function removeToast(toast, container) {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-20px)";
    setTimeout(() => {
      toast.remove();
      if (!container.hasChildNodes()) container.remove();
    }, 400);
  }

  if ($) {
    $.fn.toastAlert = function (options) {
      toastLib.showToast(options);
      return this;
    };
  }

  root.toastalert = toastLib;
})(window, window.jQuery);
//toastalert.showToast({message:'No Session. Redirecting to Login', status:'error'});


function btnsLoading(action) {
  const btnsElements = document.getElementsByClassName("btns");
  const loadingElements = document.getElementsByClassName("loading");
  if (btnsElements) {
    for (let element of btnsElements) {
      element.style.display = action ? "none" : "block"; // Hide if action is true, show otherwise
    }
  }
  if (loadingElements) {
    for (let element of loadingElements) {
      element.style.display = action ? "block" : "none"; // Show if action is true, hide otherwise
    }
  }
}

$(document).on("click", "button[type='submit'], input[type='submit']", async function (e) {

    let btn = this;
    let form = $(btn).closest("form");

    // Check if AJAX enabled
    if (form.data("ajax") !== true) { return; }

    e.preventDefault();

    let formID = form.attr("id");
    if (!formID) {        console.warn("No form ID found — stopping submit");        return;    }

    // 🔴 REQUIRED FIELD CHECK
    let isValid = true;
    let firstError = '';

    form.find("[required]").each(function () {
        let value = $(this).val().trim();
        let fieldName = $(this).attr("name") || "This field";

        if (!value) {
            isValid = false;
            firstError = fieldName + " is required";
            $(this).focus();
            return false; // break loop
        }
    });

    if (!isValid) {      goMsg({ status: "warning", msg: firstError });       return;    }

    // FormData
    let formData = new FormData(form[0]);
    await compressImages(formData);

    let arr = { form_id: formID };

    ajaxSubmit(arr, path = actionPath)
    .then((response) => {
        const callbackName = form.data("callback");
        if (callbackName && typeof window[callbackName] === "function") {
            window[callbackName](response);
        } else {
            goMsg(response, arr);
        }
    })
    .catch((error) => {
        console.log(error.message);
        goMsg({ status: "error", message: "Opps!!! Something went wrong: " });
    });
});



async function myPostAsk(arr, path = '') {
    const result = await dsAlert.question('Are you sure to proceed..??');
    if (result === 'yes') {
        myPost(arr, path = '');
    } else if (result === 'no') {
       // dsAlert.warning('User cancelled action');
    } else {
      //  dsAlert.info('Action cancelled.');
    }
}

function myPostCheck(arr, path = '')  {
    return new Promise((resolve, reject) => {
        let checked = [];
        $(".check").each(function () {
          if ($(this).is(":checked")) {     checked.push($(this).val());       }
        });

        checked = checked.toString();
        if (checked !== "") {
          arr["checked"] = checked;
          myPost(arr, path)
            .then((data) => {    resolve(data);        })
            .catch((error) => {  reject(error);        });
        } else {
          goMsg({ status: "info", msg: "Please select at least one record" });
        }
    });
}

function myPostPass(array, path = "") {
    return new Promise((resolve, reject) => {
    Swal.fire({
      title: "Warning",
      text: "Enter Password",
      input: "password",
      icon: "success",
      showCancelButton: true,
    }).then((result) => {
      if (result.value) {
        array["password"] = result.value;
        myPost(array, path)
          .then((data) => {    resolve(data);      })
          .catch((error) => { reject(error);       });
      } else {
        reject("User cancelled or empty input.");
      }
    });
  });
}


function myPostInput(array, path = "") {
  return new Promise((resolve, reject) => {
    Swal.fire({
      title: "Warning",
      text: "Enter Remarks",
      input: "text",
      icon: "success",
      showCancelButton: true,
    }).then((result) => {
      if (result.value) {
        array["remarks"] = result.value;
        myPost(array, path)
          .then((data) => {     resolve(data);         })
          .catch((error) => {  reject(error);         });
      } else {
        reject("User cancelled or empty input.");
      }
    });
  });
}

function myPost(arr, path = '') {
    let finalPath = path === '' ? actionPath : path;
    ajaxSubmit(arr, finalPath)
    .then((response) => {
        if (arr?.callback && typeof window[arr.callback] === "function") {
            window[arr.callback](response);
        } else {
            goMsg(response, arr);
        }
    })
    .catch(() => {     goMsg({status:"error", msg:"Opps!!! Something went wrong in myPost"});    });
}
async function axiosSubmit(data, path = "", html = false) {
  /*let formData = data instanceof FormData ? data : new FormData();
  if (!(data instanceof FormData)) {    for (const key in data) formData.append(key, data[key]);  }
  
  try {
    toggleButtonsByClass(true);
    const action = formData.get("action");
    const response = await axios.post(`/${action}`, formData, { 
        headers: { 'Content-Type': 'multipart/form-data' } ,
        responseType: html ? "text" : "json", // default json
        validateStatus: () => true,
        onUploadProgress: function(progressEvent) {
            if (progressEvent.lengthComputable) {
                const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            }
            if (progressEvent.lengthComputable && typeof onProgress === 'function') {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            //onProgress(percent); // Call your progress handler
            }
        }
    });
    return response.data;    
  } catch (error) {
        console.error(error);
        document.getElementById('response').innerHTML = `<div class="alert alert-danger p-1">An error occurred. Please try again.</div>`;
  } finally {
    toggleButtonsByClass(false);
  }*/
}
function ajaxSubmit(arr, path) {
    return new Promise((resolve, reject) => {
        let formData = getFormData(arr);
		let newPath = path;
		const nodejs = (document.querySelector('meta[name="nodejs"]')?.getAttribute('content') === "true");
		const action = formData.get("action") || 'na';
		if (nodejs) {	  newPath = `${path}/${action}`;		}

        $.ajax({
            type: "POST",
            url: newPath,
            data: formData,
            contentType: false,
            processData: false,
            dataType: "json",
            timeout: 0,
            beforeSend: () => btnsLoading(false),
            success: (res) => resolve(res),
            error: (xhr, status, error) => {
                reject({ status: "error", msg: "AJAX Error", detail: error });
            },
            complete: () => btnsLoading(true)
        });
    });
}

function goMsgOld(res, array = {}) {
    if (res.status === 'html') {
        if (array.div) {    document.getElementById(array.div).innerHTML = res.html;     }
    } 
    else if (res.status === 'success') {
        toastalert.showToast(res);
        //if (res.reload === "reload") {      setTimeout(() => location.reload(), 1500);     }
    } 
    else if (res.status === 'data') {      console.log("Response status data :", res);  } 
    else {     toastalert.showToast(res);    }
}
function goUrl(urlWithGet){    window.location.href = urlWithGet;      }
function goPostUrl(url, params) {
    var form = document.createElement('form');
    form.method = 'POST';
    form.action = url;
    form.style.display = 'none';
    
    // Parameters add करें
    for (var key in params) {
        if (params.hasOwnProperty(key)) {
            var input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = params[key];
            form.appendChild(input);
        }
    }
    
    document.body.appendChild(form);
    form.submit();
	// उपयोग करने का तरीका:
	//goPostUrl('https://example.com/api', {username: 'john',password: '123',userId: '001'});
}


function goMsg(res, array = {}) {
    // Check if alert type is 'swal'
    if (res.alert === 'swal') {
        Swal.fire({
            title: res.title || (res.status === 'success' ? 'Success!' : 'Alert'),
            text: res.message || res.msg || '',
            icon: res.status || 'info', // success, error, warning, info
            //timer: res.timer || 3000
        });
        
        // Agar reload true hai toh swal ke baad reload karein
        if (res.reload === "reload") {     setTimeout(() => location.reload(), res.timer || 1500);    }
        return; // Swal dikhane ke baad function yahan se exit ho jaye
    }

    // Normal Logic
    if (res.status === 'html') {
        if (array.div) {      document.getElementById(array.div).innerHTML = res.html;      }
    } 
    else if (res.status === 'success') {
        toastalert.showToast(res);
        //if (res.reload === "reload") {      setTimeout(() => location.reload(), 1500);     }
    } 
    else if (res.status === 'data') {     console.log("Response status data :", res);   } 
    else {    toastalert.showToast(res);    }
}
function getFormData(array) {
    let formData;
    if (array instanceof FormData) {
        formData = array;
    } else if ('form_id' in array) {
        var formid = document.getElementById(array['form_id']);
        formData = new FormData(formid);
    } else if (typeof array === 'object') {
        formData = new FormData();
        for (const key in array) {
            if (array.hasOwnProperty(key)) {
                formData.append(key, array[key]);
            }
        }
    } else {
        goMsg({status: "error", message: "Unable to create FormData "});
    }
    return formData;
}


function compressImages(formData) {
    //ensureCompressorLoaded(); // 🚫 stops execution if missing
    const filesToCompress = {};
    for (let [key, value] of formData.entries()) {
        if (value instanceof File && value.type.startsWith("image/")) {
            (filesToCompress[key] ??= []).push(value);
        }
    }

    if (!Object.keys(filesToCompress).length) {      return Promise.resolve();    }
    const compressionPromises = [];

    Object.entries(filesToCompress).forEach(([key, files]) => {
        files.forEach(file => {
            compressionPromises.push(
                new Promise((resolve, reject) => {
                    try {
                        new Compressor(file, {
                            quality: 0.5,
                            success(result) {
                                const compressedFile = new File( [result], file.name, {type: result.type}	);
                                resolve({key, file: compressedFile});
                            },
                            error(err) {
                                const msg = `CompressorJS is not loaded.Include any valid CompressorJS CDN: https://cdn.jsdelivr.net/npm/compressorjs/dist/compressor.min.js`;
                                goMsg({ status: "error",  message: msg});
                                reject(err);
                            }
                        });
                    } catch (err) {
                        const msg = `CompressorJS is not loaded.Include any valid CompressorJS CDN: https://cdn.jsdelivr.net/npm/compressorjs/dist/compressor.min.js`;
                        goMsg({ status: "error",  message: msg});
                        reject(err);
                    }
                })
            );
        });
    });

    return Promise.all(compressionPromises).then(compressedFiles => {
        Object.keys(filesToCompress).forEach(key => formData.delete(key));
        compressedFiles.forEach(({ key, file }) => {
            formData.append(key, file, file.name);
        });
    });
}

function copyToClipboard(element) {
    var temp = $("<input>");
    $("body").append(temp);
    temp.val(element).select();
    document.execCommand("copy");
    //alert('copied :- ' + element);
    Swal.fire('Succcess', 'Copied :- ' + element, 'success');
    temp.remove();
}

function myPostDate(array, path = "") {
  return new Promise((resolve, reject) => {
    // Get current date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];
    
    Swal.fire({
      title: "Select Date",
      text: "Choose a date",
      input: "date",
      inputValue: today, // Set default to today's date
      icon: "success",
      showCancelButton: true,
    }).then((result) => {
      if (result.value) {
        array["date"] = result.value;
        myPost(array, path)
          .then((data) => { resolve(data); })
          .catch((error) => { reject(error); });
      } else {
        reject("User cancelled or no date selected.");
      }
    });
  });
}

