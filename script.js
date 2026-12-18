
< !DOCTYPE html >
    <html lang="en">
        <head>
            <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Career Tracker</title>
                    <link rel="stylesheet" href="style.css">
                    </head>

                    <body>

                        <header>
                            <h1>Career Tracker</h1>
                            <p>My Career Development and Action Plan</p>
                        </header>

                        <main>

                            <!-- Progress Dashboard -->
                            <section class="dashboard">
                                <h2>My Progress</h2>

                                <div class="statistics">
                                    <div class="stat">
                                        <h3>Total Tasks</h3>
                                        <span id="total-tasks">0</span>
                                    </div>

                                    <div class="stat">
                                        <h3>Completed</h3>
                                        <span id="completed-tasks">0</span>
                                    </div>

                                    <div class="stat">
                                        <h3>Outstanding</h3>
                                        <span id="remaining-tasks">0</span>
                                    </div>
                                </div>

                                <p id="progress-text">0% Completed</p>

                                <div class="progress-container">
                                    <div id="progress-bar"></div>
                                </div>
                            </section>

                            <!-- CV and Professional Profile -->
                            <section class="category">
                                <h2>1. CV and Professional Profile</h2>

                                <label class="task">
                                    <input type="checkbox" id="task1">
                                        Update my CV
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task2">
                                        Update my LinkedIn profile
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task3">
                                        Update my professional summary
                                </label>
                            </section>

                            <!-- Skills Development -->
                            <section class="category">
                                <h2>2. Skills Development</h2>

                                <label class="task">
                                    <input type="checkbox" id="task4">
                                        Develop Python skills
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task5">
                                        Develop SQL skills
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task6">
                                        Develop Power BI skills
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task7">
                                        Improve Excel skills
                                </label>
                            </section>

                            <!-- Portfolio -->
                            <section class="category">
                                <h2>3. Professional Portfolio</h2>

                                <label class="task">
                                    <input type="checkbox" id="task8">
                                        Update my GitHub profile
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task9">
                                        Create a data analysis project
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task10">
                                        Create a professional portfolio
                                </label>
                            </section>

                            <!-- Job Applications -->
                            <section class="category">
                                <h2>4. Job Applications</h2>

                                <label class="task">
                                    <input type="checkbox" id="task11">
                                        Search for part-time data analyst roles
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task12">
                                        Tailor my CV to job descriptions
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task13">
                                        Submit job applications
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task14">
                                        Update my job application tracker
                                </label>
                            </section>

                            <!-- Interview Preparation -->
                            <section class="category">
                                <h2>5. Interview Preparation</h2>

                                <label class="task">
                                    <input type="checkbox" id="task15">
                                        Practise interview questions
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task16">
                                        Prepare STAR examples
                                </label>

                                <label class="task">
                                    <input type="checkbox" id="task17">
                                        Practise technical interview questions
                                </label>
                            </section>

                            <!-- Reset Button -->
                            <button id="reset-button" type="button">
                                Reset Progress
                            </button>

                        </main>

                        <footer>
                            <p>My Career Tracker | Personal Development</p>
                        </footer>

                        <script src="script.js"></script>

                    </body>
                </html>
