@echo off
echo ================================================================================
echo NETWORK ATTACK DETECTION - AUTOMATED RUN SCRIPT
echo ================================================================================
echo.
echo This script will:
echo   1. Check Python installation
echo   2. Install required packages
echo   3. Download dataset if needed
echo   4. Run complete analysis
echo   5. Generate all visualizations
echo.
echo Estimated time: 5-7 minutes
echo.
pause

echo.
echo [1/5] Checking Python installation...
python --version
if errorlevel 1 (
    echo ERROR: Python not found! Please install Python 3.8+ first.
    pause
    exit /b 1
)

echo.
echo [2/5] Installing required packages...
pip install -q -r requirements.txt
if errorlevel 1 (
    echo ERROR: Failed to install packages. Check your internet connection.
    pause
    exit /b 1
)

echo.
echo [3/5] Checking dataset...
if not exist KDDTrain+.txt (
    echo Dataset not found. Downloading from GitHub...
    curl -o KDDTrain+.txt https://raw.githubusercontent.com/defcom17/NSL_KDD/master/KDDTrain+.txt
    curl -o KDDTest+.txt https://raw.githubusercontent.com/defcom17/NSL_KDD/master/KDDTest+.txt
)

echo.
echo [4/5] Creating output directory...
if not exist visualizations mkdir visualizations

echo.
echo [5/5] Running complete analysis...
echo This may take 5-7 minutes. Please wait...
python network_attack_detection.py > output.txt 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Analysis failed! Check output.txt for details.
    type output.txt
    pause
    exit /b 1
)

echo.
echo ================================================================================
echo SUCCESS! Analysis complete.
echo ================================================================================
echo.
echo Generated files:
echo   - visualizations/ folder (8 PNG files)
echo   - output.txt (complete execution log)
echo   - Preprocessed CSV files (8 files)
echo.
echo Next steps:
echo   1. Review visualizations in visualizations/ folder
echo   2. Check results in output.txt
echo   3. Use files for your report and presentation
echo.
echo For detailed guidance, see:
echo   - README.md (full documentation)
echo   - QUICK_START_GUIDE.md (quick reference)
echo   - project_report_outline.md (report template)
echo.
pause




