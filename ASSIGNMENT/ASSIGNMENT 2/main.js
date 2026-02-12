
        let currentStep = 0;
        let totalSteps = 8;
        let timerInterval = null;
        let timeRemaining = 55 * 60; // 55 minutes in seconds

        function toggleSection(sectionId) {
            const section = document.getElementById(sectionId);
            const button = event.target;
            
            if (section.classList.contains('active')) {
                section.classList.remove('active');
                button.textContent = 'Show';
            } else {
                section.classList.add('active');
                button.textContent = 'Hide';
            }
        }

        function startCooking() {
            // Expand all sections
            document.getElementById('ingredients').classList.add('active');
            document.getElementById('steps').classList.add('active');
            document.querySelectorAll('.toggle-btn').forEach(btn => btn.textContent = 'Hide');
            
            // Highlight first step
            currentStep = 1;
            highlightStep(currentStep);
            updateProgress();
            
            // Enable next button and disable start button
            document.getElementById('next-btn').disabled = false;
            document.getElementById('start-btn').disabled = true;
            
            // Start timer
            startTimer();
        }

        function nextStep() {
            if (currentStep < totalSteps) {
                currentStep++;
                highlightStep(currentStep);
                updateProgress();
                
                if (currentStep === totalSteps) {
                    document.getElementById('next-btn').textContent = 'Finish';
                    document.getElementById('next-btn').onclick = finishCooking;
                }
            }
        }

        function highlightStep(stepNumber) {
            const steps = document.querySelectorAll('.step-item');
            steps.forEach((step, index) => {
                if (index + 1 === stepNumber) {
                    step.classList.add('highlighted');
                    step.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                    step.classList.remove('highlighted');
                }
            });
        }

        function updateProgress() {
            const progressBar = document.getElementById('progress-bar');
            const progressText = document.getElementById('progress-text');
            const percentage = (currentStep / totalSteps) * 100;
            
            progressBar.style.width = percentage + '%';
            progressText.textContent = currentStep + '/' + totalSteps + ' Steps';
        }

        function startTimer() {
            document.getElementById('timer').classList.add('active');
            
            timerInterval = setInterval(() => {
                timeRemaining--;
                
                if (timeRemaining <= 0) {
                    clearInterval(timerInterval);
                    document.getElementById('timer-value').textContent = '00:00';
                    alert('Time\'s up! Your cake should be ready!');
                    return;
                }
                
                const minutes = Math.floor(timeRemaining / 60);
                const seconds = timeRemaining % 60;
                document.getElementById('timer-value').textContent = 
                    String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
            }, 1000);
        }

        function finishCooking() {
            alert('Congratulations! You\'ve completed the recipe. Enjoy your delicious chocolate cake!');
            clearInterval(timerInterval);
            document.getElementById('next-btn').disabled = true;
        }