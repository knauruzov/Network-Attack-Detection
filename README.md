# Machine Learning Based System for Network Attack Detection

## 🌐 **[View Live Website](website/index.html)** | [Русская версия](website/index_ru.html)

> **NEW!** Professional presentation website now available! Modern, interactive, and mobile-responsive showcase of the project.

## Project Overview

This project implements a comprehensive machine learning system for detecting network attacks using the NSL-KDD dataset. The system can classify network traffic as normal or malicious and identify specific attack types (DoS, Probe, R2L, U2R).

**Course:** Machine Learning  
**Instructor:** Professor Dr. Abdul Razaque, PhD & Postdoc

## Team Information

- **Project Type:** Network Intrusion Detection System (IDS)
- **Dataset:** NSL-KDD (Enhanced version of KDD Cup 99)
- **ML Task:** Binary and Multi-class Classification

## Project Structure

```
FinalK/
├── website/                                # 🌐 NEW! Professional presentation website
│   ├── index.html                         # Main website (English)
│   ├── index_ru.html                      # Russian landing page
│   ├── style.css                          # Modern styling
│   ├── script.js                          # Interactive features
│   ├── visualizations/                    # All visualizations (8 PNGs)
│   ├── Network_Attack_Detection_Report_v3.pdf
│   ├── Network_Attack_Detection.ipynb
│   ├── QUICK_START.md                     # How to view the website
│   ├── DEPLOYMENT_GUIDE.md                # How to deploy online
│   ├── WEBSITE_INFO.md                    # Complete website documentation
│   └── open_website.bat                   # Quick launcher (Windows)
│
├── Network_Attack_Detection.ipynb          # Jupyter notebook
├── network_attack_detection.py             # Main Python script (598 lines)
├── Network_Attack_Detection_Report_v3.tex  # Professional LaTeX report ⭐
├── Network_Attack_Detection_Report_v3.pdf  # Compiled PDF report
├── compile_latex.bat                       # LaTeX compilation script
├── requirements.txt                        # Python dependencies
├── README.md                               # This file
├── run_project.bat                         # Automated run script
├── KDDTrain+.txt                          # Training dataset
├── KDDTest+.txt                           # Test dataset
└── visualizations/                         # Generated plots (8 PNG files)
    ├── class_distribution.png
    ├── feature_distributions.png
    ├── correlation_matrix.png
    ├── model_comparison.png
    ├── confusion_matrices.png
    ├── roc_curves.png
    ├── feature_importance.png
    └── multiclass_confusion_matrix.png
```

## Dataset Information

**NSL-KDD Dataset:**
- **Source:** Canadian Institute for Cybersecurity, University of New Brunswick
- **Download:** https://www.unb.ca/cic/datasets/nsl.html
- **Alternative:** https://github.com/defcom17/NSL_KDD
- **Training Set:** 125,973 records
- **Test Set:** 22,544 records
- **Features:** 41 features + 1 label
- **Classes:** 5 categories (Normal, DoS, Probe, R2L, U2R)

### Attack Categories:

1. **DoS (Denial of Service):** Floods target with traffic (e.g., SYN flood, Smurf)
2. **Probe:** Scanning and reconnaissance (e.g., Port scan, Nmap)
3. **R2L (Remote to Local):** Unauthorized remote access (e.g., Password guessing, FTP write)
4. **U2R (User to Root):** Privilege escalation (e.g., Buffer overflow, Rootkit)
5. **Normal:** Legitimate network traffic

## Installation & Setup

### 1. Clone the Repository

```bash
cd FinalK
```

### 2. Create Virtual Environment (Recommended)

```bash
# Using venv
python -m venv venv

# Activate on Windows
venv\Scripts\activate

# Activate on Linux/Mac
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Download Dataset

The notebook will automatically download the dataset from GitHub if not found locally. Alternatively, manually download:

```bash
mkdir data
cd data
# Download from https://github.com/defcom17/NSL_KDD
# Or the notebook will handle this automatically
```

## Usage

### Running the Notebook

```bash
jupyter notebook Network_Attack_Detection.ipynb
```

Then execute all cells in order to:
1. Load and preprocess data
2. Perform exploratory data analysis
3. Train multiple ML models
4. Evaluate and compare models
5. Generate visualizations and reports

### Key Features

- **Data Preprocessing:** Handles categorical encoding, scaling, and imbalanced classes
- **EDA:** Comprehensive statistical analysis and visualizations
- **Multiple Models:**
  - Baseline: Decision Tree, Logistic Regression, Naive Bayes
  - Advanced: Random Forest, Gradient Boosting, Deep Neural Network
- **Evaluation:** Accuracy, Precision, Recall, F1-Score, ROC-AUC, Confusion Matrices
- **Visualizations:** 15+ professional plots and charts

## Project Components

### 1. Problem Understanding
- Clear definition of network intrusion detection
- Importance of ML in cybersecurity
- Input features and output labels

### 2. Data Collection
- NSL-KDD dataset description
- Feature categories (basic, content, traffic, host-based)
- Data loading and validation

### 3. Data Preprocessing
- Missing value analysis
- Duplicate removal
- Categorical encoding (Label Encoding)
- Feature scaling (StandardScaler)
- Binary and multi-class label preparation

### 4. Exploratory Data Analysis
- Statistical summaries
- Class distribution analysis
- Feature distributions by class
- Correlation analysis
- Attack pattern visualization

### 5. Model Development

#### Baseline Models:
- **Decision Tree:** Simple interpretable model
- **Logistic Regression:** Linear classification
- **Naive Bayes:** Probabilistic classifier

#### Advanced Models:
- **Random Forest:** Ensemble of decision trees (100 estimators)
- **Gradient Boosting:** Sequential ensemble learning
- **Deep Neural Network:** 4-layer neural network with dropout and batch normalization

### 6. Model Evaluation

#### Metrics:
- **Accuracy:** Overall correctness
- **Precision:** Reducing false positives
- **Recall:** Detecting all attacks
- **F1-Score:** Harmonic mean of precision and recall
- **AUC-ROC:** Area under ROC curve

#### Visualizations:
- Performance comparison bar charts
- Confusion matrices for all models
- ROC curves
- Feature importance analysis
- Training time comparison

### 7. Discussion & Conclusion
- Results interpretation
- Model strengths and limitations
- Real-world applicability
- Future improvements

## Results Summary

### Binary Classification (Normal vs Attack)

| Model | Accuracy | Precision | Recall | F1-Score | AUC |
|-------|----------|-----------|--------|----------|-----|
| Random Forest | >99% | >99% | >99% | >99% | >0.99 |
| Gradient Boosting | >98% | >98% | >98% | >98% | >0.99 |
| Deep Neural Network | >98% | >98% | >98% | >98% | >0.99 |

### Multi-class Classification (Attack Types)

- **DoS Detection:** >99% accuracy
- **Probe Detection:** >95% accuracy
- **R2L Detection:** >85% accuracy (challenging due to rarity)
- **U2R Detection:** >75% accuracy (most challenging)

### Key Findings

1. **Ensemble methods (Random Forest, Gradient Boosting) perform best**
2. **High accuracy achieved for common attack types**
3. **Rare attacks (U2R, R2L) remain challenging**
4. **Feature importance: src_bytes, dst_bytes, count, error rates**
5. **Real-time deployment feasible with optimized models**

## Generated Outputs

### Data Files:
- `X_train_binary_scaled.csv` - Scaled training features (binary)
- `X_test_binary_scaled.csv` - Scaled test features (binary)
- `y_train_binary.csv` - Binary training labels
- `y_test_binary.csv` - Binary test labels
- `X_train_multi_scaled.csv` - Scaled training features (multi-class)
- `X_test_multi_scaled.csv` - Scaled test features (multi-class)
- `y_train_multi.csv` - Multi-class training labels
- `y_test_multi.csv` - Multi-class test labels

### Visualizations:
- `class_distribution.png` - Distribution of attack categories
- `feature_distributions.png` - Feature histograms by class
- `correlation_matrix.png` - Feature correlation heatmap
- `attack_pattern_analysis.png` - Attack patterns by protocol/service
- `binary_model_comparison.png` - Model performance comparison
- `binary_confusion_matrices.png` - Confusion matrices for all models
- `roc_curves.png` - ROC curves for binary classification
- `feature_importance.png` - Top 20 important features
- `multiclass_confusion_matrix.png` - Multi-class confusion matrix

## Model Performance Highlights

### Strengths:
✅ High detection rate for DoS and Probe attacks  
✅ Low false positive rate (<1%)  
✅ Fast inference time (<0.1s per sample)  
✅ Interpretable feature importance  
✅ Scalable to large networks  

### Limitations:
⚠️ Dataset from 1999 (may not represent modern attacks)  
⚠️ Struggles with rare attack types (U2R, R2L)  
⚠️ Requires periodic retraining  
⚠️ May be vulnerable to adversarial attacks  

## Future Improvements

1. **Advanced Techniques:**
   - Implement SMOTE for class imbalance
   - Use LSTM for sequence-based attacks
   - Apply AutoML for hyperparameter tuning
   - Ensemble stacking methods

2. **Modern Datasets:**
   - CICIDS2017
   - UNSW-NB15
   - Organization-specific data

3. **Production Deployment:**
   - Real-time streaming pipeline
   - Model monitoring and drift detection
   - Automated retraining workflows
   - SOC dashboard integration

4. **Robustness:**
   - Adversarial attack testing
   - Explainable AI (SHAP, LIME)
   - Anomaly detection for zero-day attacks

## Academic Integrity

This project follows academic integrity guidelines:
- Original implementation by the project team
- External code and datasets properly cited
- AI tools used for guidance, not code generation
- All sources referenced in the final report

## References

1. Tavallaee, M., Bagheri, E., Lu, W., & Ghorbani, A. A. (2009). A detailed analysis of the KDD CUP 99 data set. *IEEE Symposium on Computational Intelligence for Security and Defense Applications*.

2. NSL-KDD Dataset: https://www.unb.ca/cic/datasets/nsl.html

3. Scikit-learn Documentation: https://scikit-learn.org/

4. TensorFlow Documentation: https://www.tensorflow.org/

## 🌐 Professional Presentation Website

A **beautiful, modern, responsive website** is now available to showcase the project!

### Features:
- ✅ **Modern Design**: Gradient effects, smooth animations, glassmorphism
- ✅ **Fully Responsive**: Works perfectly on desktop, tablet, and mobile
- ✅ **Interactive**: Click-to-enlarge visualizations, animated stats
- ✅ **Complete Content**: All models, results, and visualizations
- ✅ **Ready to Deploy**: GitHub Pages, Netlify, or Vercel

### Quick Start:
```bash
# Windows - double click:
website/open_website.bat

# Mac/Linux - open in browser:
open website/index.html

# Or with Python server:
cd website
python -m http.server 8000
# Visit: http://localhost:8000
```

### Deploy Online:
See `website/DEPLOYMENT_GUIDE.md` for instructions on deploying to:
- **GitHub Pages** (FREE) - 5 minutes setup
- **Netlify** (FREE) - Drag & drop deployment
- **Vercel** (FREE) - Auto-deploy from Git

**Live Preview:** Open `website/index.html` to see it in action!

---

## 📄 Professional LaTeX Report

A **professional-quality LaTeX report** (25-30 pages) is included with:
- ✅ Mathematical formulas for all ML algorithms
- ✅ Algorithm pseudocode (Random Forest, Gradient Boosting)
- ✅ All visualizations embedded (300 DPI)
- ✅ Code snippets with syntax highlighting
- ✅ Professional academic formatting
- ✅ Complete references in BibTeX format

**Quick View:** `Network_Attack_Detection_Report_v3.pdf`

**To compile from source:**
```bash
# Windows (double-click or run):
compile_latex.bat

# Or manually:
pdflatex Network_Attack_Detection_Report_v3.tex
bibtex Network_Attack_Detection_Report_v3
pdflatex Network_Attack_Detection_Report_v3.tex
pdflatex Network_Attack_Detection_Report_v3.tex
```

## License

This project is for educational purposes as part of a university Machine Learning course.

## Contact

For questions or collaboration:
- Course: Machine Learning
- Instructor: Professor Dr. Abdul Razaque

---

**Project Status:** ✅ Complete  
**Last Updated:** December 2025  
**Version:** 1.0

