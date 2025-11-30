@echo off 
echo @import 'tailwindcss/base'; 
echo @import 'tailwindcss/components'; 
echo @import 'tailwindcss/utilities'; 
echo. 
echo * { 
echo   margin: 0; 
echo   padding: 0; 
echo   box-sizing: border-box; 
echo } 
echo. 
echo body { 
echo   font-family: 'Inter', system-ui, sans-serif; 
echo   background-color: #0a0f0d; 
echo   color: #ecfdf5; 
echo   overflow-x: hidden; 
echo } 
echo. 
echo .glassmorphism { 
echo   background: rgba(255, 255, 255, 0.05); 
echo   backdrop-filter: blur(10px); 
echo   border: 1px solid rgba(255, 255, 255, 0.1); 
echo } 
echo. 
echo .radial-gradient { 
echo   background: radial-gradient(circle at center, rgba(16, 185, 129, 0.15) 0%%, transparent 70%%); 
echo } 
