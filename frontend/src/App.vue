<template>
  <div class="cv-app">
    <!-- Navigation -->
    <nav class="app-nav">
      <h1>✨ CV Builder Pro</h1>
      <div class="nav-actions">
        <select v-model="selectedLanguage" @change="changeLanguage" class="language-select">
          <option value="fr">🇫🇷 Français</option>
          <option value="en">🇬🇧 English</option>
          <option value="ar">🇸🇦 العربية</option>
        </select>
        <button @click="resetForm" class="nav-btn">{{ currentTranslations.reset }}</button>
        <button @click="toggleTheme" class="nav-btn">
          {{ darkMode ? currentTranslations.lightMode : currentTranslations.darkMode }}
        </button>
      </div>
    </nav>

    <main class="app-container">
      <!-- Formulaire -->
      <div class="form-section">
        <div class="form-tabs">
          <button 
            v-for="tab in tabs" 
            :key="tab.id" 
            @click="activeTab = tab.id"
            :class="{ 'active-tab': activeTab === tab.id }"
          >
            {{ currentTranslations[tab.id] }}
          </button>
        </div>

        <form @submit.prevent="submitCV" class="cv-form">
          <!-- Informations Personnelles -->
          <div v-show="activeTab === 'personal'" class="form-page">
            <h2>{{ currentTranslations.personalInfo }}</h2>
            
            <div class="form-row">
              <div class="form-group">
                <label for="name">{{ currentTranslations.fullName }}*</label>
                <input id="name" v-model="cvData.name" required :placeholder="currentTranslations.namePlaceholder" />
              </div>
              <div class="form-group">
                <label for="title">{{ currentTranslations.jobTitle }}</label>
                <input id="title" v-model="cvData.title" :placeholder="currentTranslations.titlePlaceholder" />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="email">Email*</label>
                <input id="email" type="email" v-model="cvData.email" required placeholder="exemple@email.com" />
              </div>
              <div class="form-group">
                <label for="phone">{{ currentTranslations.phone }}</label>
                <input id="phone" v-model="cvData.phone" :placeholder="currentTranslations.phonePlaceholder" />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="address">{{ currentTranslations.address }}</label>
                <input id="address" v-model="cvData.address" :placeholder="currentTranslations.addressPlaceholder" />
              </div>
              <div class="form-group">
                <label for="linkedin">LinkedIn</label>
                <input id="linkedin" v-model="cvData.linkedin" placeholder="linkedin.com/in/votrenom" />
              </div>
            </div>

            <div class="form-group">
              <label for="summary">{{ currentTranslations.profile }}</label>
              <textarea id="summary" v-model="cvData.summary" rows="4" 
                :placeholder="currentTranslations.summaryPlaceholder"></textarea>
            </div>
          </div>

          <!-- Expérience Professionnelle -->
          <div v-show="activeTab === 'experience'" class="form-page">
            <h2>{{ currentTranslations.experience }}</h2>
            
            <div v-for="(exp, index) in cvData.experience" :key="index" class="experience-item">
              <div class="form-row">
                <div class="form-group">
                  <label :for="'jobTitle'+index">{{ currentTranslations.position }}*</label>
                  <input :id="'jobTitle'+index" v-model="exp.jobTitle" required :placeholder="currentTranslations.positionPlaceholder" />
                </div>
                <div class="form-group">
                  <label :for="'company'+index">{{ currentTranslations.company }}*</label>
                  <input :id="'company'+index" v-model="exp.company" required :placeholder="currentTranslations.companyPlaceholder" />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label :for="'startDate'+index">{{ currentTranslations.startDate }}*</label>
                  <input :id="'startDate'+index" type="month" v-model="exp.startDate" required />
                </div>
                <div class="form-group">
                  <label :for="'endDate'+index">{{ currentTranslations.endDate }}</label>
                  <input :id="'endDate'+index" type="month" v-model="exp.endDate" />
                  <label class="checkbox-label">
                    <input type="checkbox" v-model="exp.current" @change="toggleCurrentJob(index)" />
                    {{ currentTranslations.currentJob }}
                  </label>
                </div>
              </div>

              <div class="form-group">
                <label :for="'description'+index">{{ currentTranslations.description }}*</label>
                <textarea :id="'description'+index" v-model="exp.description" rows="3" required
                  :placeholder="currentTranslations.descriptionPlaceholder"></textarea>
              </div>

              <button type="button" @click="removeExperience(index)" class="remove-btn">{{ currentTranslations.delete }} 🗑</button>
            </div>

            <button type="button" @click="addExperience" class="add-btn">➕ {{ currentTranslations.addExperience }}</button>
          </div>

          <!-- Formation -->
          <div v-show="activeTab === 'education'" class="form-page">
            <h2>{{ currentTranslations.education }}</h2>
            
            <div v-for="(edu, index) in cvData.education" :key="index" class="education-item">
              <div class="form-row">
                <div class="form-group">
                  <label :for="'degree'+index">{{ currentTranslations.degree }}*</label>
                  <input :id="'degree'+index" v-model="edu.degree" required :placeholder="currentTranslations.degreePlaceholder" />
                </div>
                <div class="form-group">
                  <label :for="'institution'+index">{{ currentTranslations.institution }}*</label>
                  <input :id="'institution'+index" v-model="edu.institution" required :placeholder="currentTranslations.institutionPlaceholder" />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label :for="'eduStartDate'+index">{{ currentTranslations.startDate }}*</label>
                  <input :id="'eduStartDate'+index" type="month" v-model="edu.startDate" required />
                </div>
                <div class="form-group">
                  <label :for="'eduEndDate'+index">{{ currentTranslations.endDate }}*</label>
                  <input :id="'eduEndDate'+index" type="month" v-model="edu.endDate" required />
                </div>
              </div>

              <div class="form-group">
                <label :for="'eduDescription'+index">{{ currentTranslations.description }}</label>
                <textarea :id="'eduDescription'+index" v-model="edu.description" rows="2"
                  :placeholder="currentTranslations.eduDescriptionPlaceholder"></textarea>
              </div>

              <button type="button" @click="removeEducation(index)" class="remove-btn">{{ currentTranslations.delete }} 🗑</button>
            </div>

            <button type="button" @click="addEducation" class="add-btn">➕ {{ currentTranslations.addEducation }}</button>
          </div>

          <!-- Compétences -->
          <div v-show="activeTab === 'skills'" class="form-page">
            <h2>{{ currentTranslations.skills }}</h2>
            
            <div class="form-group">
              <label>{{ currentTranslations.technicalSkills }}</label>
              <input v-model="technicalSkillsInput" @keyup.enter="addTechnicalSkill" 
                :placeholder="currentTranslations.techSkillsPlaceholder" />
              <div class="tags-container">
                <span v-for="(skill, index) in cvData.skills.technical" :key="'tech-'+index" class="skill-tag">
                  {{ skill }}
                  <span @click="removeSkill('technical', index)" class="remove-tag">×</span>
                </span>
              </div>
            </div>

            <div class="form-group">
              <label>{{ currentTranslations.softSkills }}</label>
              <input v-model="softSkillsInput" @keyup.enter="addSoftSkill" 
                :placeholder="currentTranslations.softSkillsPlaceholder" />
              <div class="tags-container">
                <span v-for="(skill, index) in cvData.skills.soft" :key="'soft-'+index" class="skill-tag soft">
                  {{ skill }}
                  <span @click="removeSkill('soft', index)" class="remove-tag">×</span>
                </span>
              </div>
            </div>

            <div class="form-group">
              <label>{{ currentTranslations.languages }}</label>
              <div v-for="(lang, index) in cvData.languages" :key="'lang-'+index" class="language-item">
                <select v-model="lang.language" class="lang-select">
                  <option value="">{{ currentTranslations.selectLanguage }}</option>
                  <option v-for="(option, optIndex) in languageOptions" :key="optIndex" :value="option">
                    {{ option }}
                  </option>
                </select>
                <select v-model="lang.proficiency" class="proficiency-select">
                  <option value="">{{ currentTranslations.proficiencyLevel }}</option>
                  <option v-for="(level, levelIndex) in proficiencyLevels" :key="levelIndex" :value="level">
                    {{ level }}
                  </option>
                </select>
                <button type="button" @click="removeLanguage(index)" class="remove-btn small">🗑</button>
              </div>
              <button type="button" @click="addLanguage" class="add-btn small">➕ {{ currentTranslations.addLanguage }}</button>
            </div>
          </div>

          <!-- Autres sections -->
          <div v-show="activeTab === 'others'" class="form-page">
            <h2>{{ currentTranslations.otherInfo }}</h2>
            
            <div class="form-group">
              <label>{{ currentTranslations.certifications }}</label>
              <div v-for="(cert, index) in cvData.certifications" :key="'cert-'+index" class="certification-item">
                <input v-model="cert.name" :placeholder="currentTranslations.certNamePlaceholder" />
                <input v-model="cert.issuer" :placeholder="currentTranslations.certIssuerPlaceholder" />
                <input v-model="cert.date" type="month" :placeholder="currentTranslations.certDatePlaceholder" />
                <button type="button" @click="removeCertification(index)" class="remove-btn small">🗑</button>
              </div>
              <button type="button" @click="addCertification" class="add-btn small">➕ {{ currentTranslations.addCertification }}</button>
            </div>

            <div class="form-group">
              <label>{{ currentTranslations.projects }}</label>
              <div v-for="(project, index) in cvData.projects" :key="'proj-'+index" class="project-item">
                <input v-model="project.name" :placeholder="currentTranslations.projectNamePlaceholder" />
                <textarea v-model="project.description" rows="2" :placeholder="currentTranslations.projectDescPlaceholder"></textarea>
                <button type="button" @click="removeProject(index)" class="remove-btn small">🗑</button>
              </div>
              <button type="button" @click="addProject" class="add-btn small">➕ {{ currentTranslations.addProject }}</button>
            </div>

            <div class="form-group">
              <label for="hobbies">{{ currentTranslations.hobbies }}</label>
              <input id="hobbies" v-model="hobbiesInput" @keyup.enter="addHobby" 
                :placeholder="currentTranslations.hobbiesPlaceholder" />
              <div class="tags-container">
                <span v-for="(hobby, index) in cvData.hobbies" :key="'hobby-'+index" class="skill-tag hobby">
                  {{ hobby }}
                  <span @click="removeHobby(index)" class="remove-tag">×</span>
                </span>
              </div>
            </div>
          </div>

          <div class="form-actions">
            <button v-if="activeTab !== 'personal'" type="button" @click="prevTab" class="nav-btn">← {{ currentTranslations.previous }}</button>
            <button v-if="activeTab !== 'others'" type="button" @click="nextTab" class="nav-btn">{{ currentTranslations.next }} →</button>
            <button v-if="activeTab === 'others'" type="submit" class="submit-btn">✅ {{ currentTranslations.generateCV }}</button>
          </div>
        </form>
      </div>

      <!-- Aperçu -->
      <div class="preview-section">
        <div class="preview-actions">
          <h2>{{ currentTranslations.cvPreview }}</h2>
          <div>
            <select v-model="selectedTemplate" class="template-select">
              <option value="ats">{{ currentTranslations.atsFormat }}</option>
              <option value="modern">{{ currentTranslations.modernFormat }}</option>
              <option value="creative">{{ currentTranslations.creativeFormat }}</option>
            </select>
            <button @click="generatePDF" class="pdf-btn">⬇ {{ currentTranslations.downloadPDF }}</button>
          </div>
        </div>

        <article class="cv-preview" :class="{ 'dark-preview': darkMode }">
          <!-- Format ATS -->
          <div v-if="selectedTemplate === 'ats'" class="ats-template">
            <header class="cv-header">
              <h1>{{ cvData.name }}</h1>
              <h2 v-if="cvData.title">{{ cvData.title }}</h2>
              <div class="contact-info">
                <div v-if="cvData.email">📧 {{ cvData.email }}</div>
                <div v-if="cvData.phone">📱 {{ cvData.phone }}</div>
                <div v-if="cvData.address">📍 {{ cvData.address }}</div>
                <div v-if="cvData.linkedin">🔗 {{ cvData.linkedin }}</div>
              </div>
            </header>

            <section v-if="cvData.summary" class="cv-section">
              <h3>{{ currentTranslations.previewProfile }}</h3>
              <p>{{ cvData.summary }}</p>
            </section>

            <section v-if="cvData.experience.length > 0" class="cv-section">
              <h3>{{ currentTranslations.previewExperience }}</h3>
              <div v-for="(exp, index) in cvData.experience" :key="'preview-exp-'+index" class="experience-item">
                <div class="exp-header">
                  <strong>{{ exp.jobTitle }}</strong> - {{ exp.company }}
                  <div class="exp-date">
                    {{ formatDate(exp.startDate) }} - {{ exp.current ? currentTranslations.present : formatDate(exp.endDate) }}
                  </div>
                </div>
                <p class="exp-description">{{ exp.description }}</p>
              </div>
            </section>

            <section v-if="cvData.education.length > 0" class="cv-section">
              <h3>{{ currentTranslations.previewEducation }}</h3>
              <div v-for="(edu, index) in cvData.education" :key="'preview-edu-'+index" class="education-item">
                <div class="edu-header">
                  <strong>{{ edu.degree }}</strong> - {{ edu.institution }}
                  <div class="edu-date">
                    {{ formatDate(edu.startDate) }} - {{ formatDate(edu.endDate) }}
                  </div>
                </div>
                <p v-if="edu.description" class="edu-description">{{ edu.description }}</p>
              </div>
            </section>

            <section v-if="cvData.skills.technical.length > 0" class="cv-section">
              <h3>{{ currentTranslations.previewTechSkills }}</h3>
              <div class="skills-list">
                <span v-for="(skill, index) in cvData.skills.technical" :key="'preview-tech-'+index" class="skill-item">
                  {{ skill }}
                </span>
              </div>
            </section>

            <section v-if="cvData.skills.soft.length > 0" class="cv-section">
              <h3>{{ currentTranslations.previewSoftSkills }}</h3>
              <div class="skills-list">
                <span v-for="(skill, index) in cvData.skills.soft" :key="'preview-soft-'+index" class="skill-item soft">
                  {{ skill }}
                </span>
              </div>
            </section>

            <section v-if="cvData.languages.length > 0" class="cv-section">
              <h3>{{ currentTranslations.previewLanguages }}</h3>
              <ul>
                <li v-for="(lang, index) in cvData.languages" :key="'preview-lang-'+index">
                  {{ lang.language }} - {{ lang.proficiency }}
                </li>
              </ul>
            </section>

            <section v-if="cvData.certifications.length > 0" class="cv-section">
              <h3>{{ currentTranslations.previewCertifications }}</h3>
              <ul>
                <li v-for="(cert, index) in cvData.certifications" :key="'preview-cert-'+index">
                  <strong>{{ cert.name }}</strong> - {{ cert.issuer }} ({{ cert.date }})
                </li>
              </ul>
            </section>

            <section v-if="cvData.projects.length > 0" class="cv-section">
              <h3>{{ currentTranslations.previewProjects }}</h3>
              <div v-for="(project, index) in cvData.projects" :key="'preview-proj-'+index" class="project-item">
                <strong>{{ project.name }}</strong>
                <p>{{ project.description }}</p>
              </div>
            </section>

            <section v-if="cvData.hobbies.length > 0" class="cv-section">
              <h3>{{ currentTranslations.previewHobbies }}</h3>
              <div class="hobbies-list">
                <span v-for="(hobby, index) in cvData.hobbies" :key="'preview-hobby-'+index" class="hobby-item">
                  {{ hobby }}
                </span>
              </div>
            </section>
          </div>

          <!-- Format Moderne -->
          <div v-if="selectedTemplate === 'modern'" class="modern-template">
            <div class="modern-header">
              <div>
                <h1>{{ cvData.name }}</h1>
                <h2 v-if="cvData.title">{{ cvData.title }}</h2>
              </div>
              <div class="modern-contact">
                <div v-if="cvData.email">📧 {{ cvData.email }}</div>
                <div v-if="cvData.phone">📱 {{ cvData.phone }}</div>
                <div v-if="cvData.address">📍 {{ cvData.address }}</div>
                <div v-if="cvData.linkedin">🔗 {{ cvData.linkedin }}</div>
              </div>
            </div>
            
            <section v-if="cvData.summary" class="modern-section">
              <h3>{{ currentTranslations.previewProfile }}</h3>
              <p>{{ cvData.summary }}</p>
            </section>
            
            <div class="modern-columns">
              <div class="modern-main">
                <section v-if="cvData.experience.length > 0" class="modern-section">
                  <h3>{{ currentTranslations.previewExperience }}</h3>
                  <div v-for="(exp, index) in cvData.experience" :key="'modern-exp-'+index" class="modern-item">
                    <div class="modern-item-header">
                      <strong>{{ exp.jobTitle }}</strong>
                      <span class="modern-item-date">
                        {{ formatDate(exp.startDate) }} - {{ exp.current ? currentTranslations.present : formatDate(exp.endDate) }}
                      </span>
                    </div>
                    <div class="modern-item-subheader">{{ exp.company }}</div>
                    <p class="modern-item-description">{{ exp.description }}</p>
                  </div>
                </section>
                
                <section v-if="cvData.education.length > 0" class="modern-section">
                  <h3>{{ currentTranslations.previewEducation }}</h3>
                  <div v-for="(edu, index) in cvData.education" :key="'modern-edu-'+index" class="modern-item">
                    <div class="modern-item-header">
                      <strong>{{ edu.degree }}</strong>
                      <span class="modern-item-date">
                        {{ formatDate(edu.startDate) }} - {{ formatDate(edu.endDate) }}
                      </span>
                    </div>
                    <div class="modern-item-subheader">{{ edu.institution }}</div>
                    <p v-if="edu.description" class="modern-item-description">{{ edu.description }}</p>
                  </div>
                </section>
              </div>
              
              <div class="modern-sidebar">
                <section v-if="cvData.skills.technical.length > 0" class="modern-section">
                  <h3>{{ currentTranslations.previewTechSkills }}</h3>
                  <ul class="modern-skills">
                    <li v-for="(skill, index) in cvData.skills.technical" :key="'modern-tech-'+index">
                      {{ skill }}
                    </li>
                  </ul>
                </section>
                
                <section v-if="cvData.skills.soft.length > 0" class="modern-section">
                  <h3>{{ currentTranslations.previewSoftSkills }}</h3>
                  <ul class="modern-skills soft">
                    <li v-for="(skill, index) in cvData.skills.soft" :key="'modern-soft-'+index">
                      {{ skill }}
                    </li>
                  </ul>
                </section>
                
                <section v-if="cvData.languages.length > 0" class="modern-section">
                  <h3>{{ currentTranslations.previewLanguages }}</h3>
                  <ul class="modern-languages">
                    <li v-for="(lang, index) in cvData.languages" :key="'modern-lang-'+index">
                      <span class="modern-language">{{ lang.language }}</span>
                      <span class="modern-proficiency">{{ lang.proficiency }}</span>
                    </li>
                  </ul>
                </section>
                
                <section v-if="cvData.hobbies.length > 0" class="modern-section">
                  <h3>{{ currentTranslations.previewHobbies }}</h3>
                  <ul class="modern-hobbies">
                    <li v-for="(hobby, index) in cvData.hobbies" :key="'modern-hobby-'+index">
                      {{ hobby }}
                    </li>
                  </ul>
                </section>
              </div>
            </div>
          </div>

          <!-- Format Créatif -->
          <div v-if="selectedTemplate === 'creative'" class="creative-template">
            <div class="creative-header">
              <div class="creative-name">
                <h1>{{ cvData.name }}</h1>
                <h2 v-if="cvData.title">{{ cvData.title }}</h2>
              </div>
              <div class="creative-contact">
                <div v-if="cvData.email"><span>📧</span> {{ cvData.email }}</div>
                <div v-if="cvData.phone"><span>📱</span> {{ cvData.phone }}</div>
                <div v-if="cvData.address"><span>📍</span> {{ cvData.address }}</div>
                <div v-if="cvData.linkedin"><span>🔗</span> {{ cvData.linkedin }}</div>
              </div>
            </div>
            
            <div class="creative-content">
              <div class="creative-main">
                <section v-if="cvData.summary" class="creative-section">
                  <h3><span>❖</span> {{ currentTranslations.previewProfile }}</h3>
                  <p>{{ cvData.summary }}</p>
                </section>
                
                <section v-if="cvData.experience.length > 0" class="creative-section">
                  <h3><span>❖</span> {{ currentTranslations.previewExperience }}</h3>
                  <div v-for="(exp, index) in cvData.experience" :key="'creative-exp-'+index" class="creative-item">
                    <div class="creative-item-header">
                      <div>
                        <strong>{{ exp.jobTitle }}</strong>
                        <em>{{ exp.company }}</em>
                      </div>
                      <span class="creative-item-date">
                        {{ formatDate(exp.startDate) }} - {{ exp.current ? currentTranslations.present : formatDate(exp.endDate) }}
                      </span>
                    </div>
                    <p class="creative-item-description">{{ exp.description }}</p>
                  </div>
                </section>
                
                <section v-if="cvData.education.length > 0" class="creative-section">
                  <h3><span>❖</span> {{ currentTranslations.previewEducation }}</h3>
                  <div v-for="(edu, index) in cvData.education" :key="'creative-edu-'+index" class="creative-item">
                    <div class="creative-item-header">
                      <div>
                        <strong>{{ edu.degree }}</strong>
                        <em>{{ edu.institution }}</em>
                      </div>
                      <span class="creative-item-date">
                        {{ formatDate(edu.startDate) }} - {{ formatDate(edu.endDate) }}
                      </span>
                    </div>
                    <p v-if="edu.description" class="creative-item-description">{{ edu.description }}</p>
                  </div>
                </section>
              </div>
              
              <div class="creative-sidebar">
                <section v-if="cvData.skills.technical.length > 0" class="creative-section">
                  <h3><span>❖</span> {{ currentTranslations.previewTechSkills }}</h3>
                  <div class="creative-skills">
                    <div v-for="(skill, index) in cvData.skills.technical" :key="'creative-tech-'+index" class="creative-skill">
                      {{ skill }}
                    </div>
                  </div>
                </section>
                
                <section v-if="cvData.skills.soft.length > 0" class="creative-section">
                  <h3><span>❖</span> {{ currentTranslations.previewSoftSkills }}</h3>
                  <div class="creative-skills soft">
                    <div v-for="(skill, index) in cvData.skills.soft" :key="'creative-soft-'+index" class="creative-skill">
                      {{ skill }}
                    </div>
                  </div>
                </section>
                
                <section v-if="cvData.languages.length > 0" class="creative-section">
                  <h3><span>❖</span> {{ currentTranslations.previewLanguages }}</h3>
                  <div class="creative-languages">
                    <div v-for="(lang, index) in cvData.languages" :key="'creative-lang-'+index" class="creative-language">
                      <span>{{ lang.language }}</span>
                      <div class="creative-proficiency">
                        <div v-for="i in 5" :key="i" 
                             :class="{ 'filled': i <= getProficiencyLevel(lang.proficiency) }"></div>
                      </div>
                    </div>
                  </div>
                </section>
                
                <section v-if="cvData.hobbies.length > 0" class="creative-section">
                  <h3><span>❖</span> {{ currentTranslations.previewHobbies }}</h3>
                  <div class="creative-hobbies">
                    <div v-for="(hobby, index) in cvData.hobbies" :key="'creative-hobby-'+index" class="creative-hobby">
                      {{ hobby }}
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  </div>
</template>

<script>
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import html2canvas from 'html2canvas';

export default {
  data() {
    return {
      activeTab: 'personal',
      tabs: [
        { id: 'personal', label: 'Informations' },
        { id: 'experience', label: 'Expérience' },
        { id: 'education', label: 'Formation' },
        { id: 'skills', label: 'Compétences' },
        { id: 'others', label: 'Autres' }
      ],
      cvData: {
        name: '',
        title: '',
        email: '',
        phone: '',
        address: '',
        linkedin: '',
        summary: '',
        experience: [],
        education: [],
        skills: {
          technical: [],
          soft: []
        },
        languages: [],
        certifications: [],
        projects: [],
        hobbies: []
      },
      technicalSkillsInput: '',
      softSkillsInput: '',
      hobbiesInput: '',
      showPreview: false,
      selectedTemplate: 'ats',
      darkMode: false,
      selectedLanguage: 'fr',
      languageOptions: ['Français', 'Anglais', 'Espagnol', 'Allemand', 'Italien', 'Chinois', 'Arabe', 'Portugais', 'Russe', 'Japonais'],
      proficiencyLevels: ['Débutant', 'Intermédiaire', 'Avancé', 'Courant', 'Bilingue', 'Natif'],
      translations: {
        fr: {
          reset: '🔄 Réinitialiser',
          lightMode: '☀️ Mode clair',
          darkMode: '🌙 Mode sombre',
          personal: 'Informations',
          experience: 'Expérience',
          education: 'Formation',
          skills: 'Compétences',
          others: 'Autres',
          personalInfo: '👤 Informations Personnelles',
          fullName: 'Nom complet',
          namePlaceholder: 'Prénom Nom',
          jobTitle: 'Titre professionnel',
          titlePlaceholder: 'Développeur Full Stack',
          phone: 'Téléphone',
          phonePlaceholder: '+33 6 12 34 56 78',
          address: 'Adresse',
          addressPlaceholder: '123 Rue de Paris, 75000',
          profile: 'Profil professionnel (résumé)',
          summaryPlaceholder: 'Décrivez brièvement votre parcours, vos compétences et vos objectifs professionnels...',
          position: 'Poste',
          positionPlaceholder: 'Développeur Front-End',
          company: 'Entreprise',
          companyPlaceholder: 'Nom de l\'entreprise',
          startDate: 'Date de début',
          endDate: 'Date de fin',
          currentJob: 'Poste actuel',
          description: 'Description',
          descriptionPlaceholder: 'Décrivez vos responsabilités et réalisations (utilisez des verbes d\'action)',
          delete: 'Supprimer',
          addExperience: 'Ajouter une expérience',
          degree: 'Diplôme',
          degreePlaceholder: 'Master en Informatique',
          institution: 'Établissement',
          institutionPlaceholder: 'Université Paris-Saclay',
          eduDescriptionPlaceholder: 'Mentionnez des projets, spécialisations ou distinctions',
          addEducation: 'Ajouter une formation',
          technicalSkills: 'Compétences techniques (séparées par des virgules)',
          techSkillsPlaceholder: 'JavaScript, React, Node.js, Python',
          softSkills: 'Compétences professionnelles (soft skills)',
          softSkillsPlaceholder: 'Communication, Leadership, Travail d\'équipe',
          languages: 'Langues',
          selectLanguage: 'Sélectionnez une langue',
          proficiencyLevel: 'Niveau',
          addLanguage: 'Ajouter une langue',
          otherInfo: '📌 Autres Informations',
          certifications: 'Certifications',
          certNamePlaceholder: 'Nom de la certification',
          certIssuerPlaceholder: 'Organisme certificateur',
          certDatePlaceholder: 'Date d\'obtention',
          addCertification: 'Ajouter une certification',
          projects: 'Projets personnels',
          projectNamePlaceholder: 'Nom du projet',
          projectDescPlaceholder: 'Description du projet',
          addProject: 'Ajouter un projet',
          hobbies: 'Centres d\'intérêt',
          hobbiesPlaceholder: 'Voyages, Photographie, Lecture...',
          previous: 'Précédent',
          next: 'Suivant',
          generateCV: 'Générer le CV',
          cvPreview: '📄 Aperçu du CV',
          atsFormat: 'Format ATS',
          modernFormat: 'Moderne',
          creativeFormat: 'Créatif',
          downloadPDF: 'Télécharger PDF',
          previewProfile: 'PROFIL PROFESSIONNEL',
          previewExperience: 'EXPÉRIENCE PROFESSIONNELLE',
          previewEducation: 'FORMATION',
          previewTechSkills: 'COMPÉTENCES TECHNIQUES',
          previewSoftSkills: 'COMPÉTENCES PROFESSIONNELLES',
          previewLanguages: 'LANGUES',
          previewCertifications: 'CERTIFICATIONS',
          previewProjects: 'PROJETS PERSONNELS',
          previewHobbies: 'CENTRES D\'INTÉRÊT',
          present: 'Présent'
        },
        en: {
          reset: '🔄 Reset',
          lightMode: '☀️ Light mode',
          darkMode: '🌙 Dark mode',
          personal: 'Personal',
          experience: 'Experience',
          education: 'Education',
          skills: 'Skills',
          others: 'Others',
          personalInfo: '👤 Personal Information',
          fullName: 'Full name',
          namePlaceholder: 'First Name Last Name',
          jobTitle: 'Professional title',
          titlePlaceholder: 'Full Stack Developer',
          phone: 'Phone',
          phonePlaceholder: '+1 123 456 7890',
          address: 'Address',
          addressPlaceholder: '123 Main St, New York, NY',
          profile: 'Professional profile (summary)',
          summaryPlaceholder: 'Briefly describe your background, skills and professional goals...',
          position: 'Position',
          positionPlaceholder: 'Front-End Developer',
          company: 'Company',
          companyPlaceholder: 'Company name',
          startDate: 'Start date',
          endDate: 'End date',
          currentJob: 'Current position',
          description: 'Description',
          descriptionPlaceholder: 'Describe your responsibilities and achievements (use action verbs)',
          delete: 'Delete',
          addExperience: 'Add experience',
          degree: 'Degree',
          degreePlaceholder: 'Master in Computer Science',
          institution: 'Institution',
          institutionPlaceholder: 'University of Paris-Saclay',
          eduDescriptionPlaceholder: 'Mention projects, specializations or distinctions',
          addEducation: 'Add education',
          technicalSkills: 'Technical skills (comma separated)',
          techSkillsPlaceholder: 'JavaScript, React, Node.js, Python',
          softSkills: 'Professional skills (soft skills)',
          softSkillsPlaceholder: 'Communication, Leadership, Teamwork',
          languages: 'Languages',
          selectLanguage: 'Select a language',
          proficiencyLevel: 'Proficiency level',
          addLanguage: 'Add language',
          otherInfo: '📌 Other Information',
          certifications: 'Certifications',
          certNamePlaceholder: 'Certification name',
          certIssuerPlaceholder: 'Certifying organization',
          certDatePlaceholder: 'Date obtained',
          addCertification: 'Add certification',
          projects: 'Personal projects',
          projectNamePlaceholder: 'Project name',
          projectDescPlaceholder: 'Project description',
          addProject: 'Add project',
          hobbies: 'Hobbies',
          hobbiesPlaceholder: 'Travel, Photography, Reading...',
          previous: 'Previous',
          next: 'Next',
          generateCV: 'Generate CV',
          cvPreview: '📄 CV Preview',
          atsFormat: 'ATS Format',
          modernFormat: 'Modern',
          creativeFormat: 'Creative',
          downloadPDF: 'Download PDF',
          previewProfile: 'PROFESSIONAL PROFILE',
          previewExperience: 'PROFESSIONAL EXPERIENCE',
          previewEducation: 'EDUCATION',
          previewTechSkills: 'TECHNICAL SKILLS',
          previewSoftSkills: 'SOFT SKILLS',
          previewLanguages: 'LANGUAGES',
          previewCertifications: 'CERTIFICATIONS',
          previewProjects: 'PERSONAL PROJECTS',
          previewHobbies: 'HOBBIES',
          present: 'Present'
        },
        ar: {
          reset: '🔄 إعادة تعيين',
          lightMode: '☀️ وضع النهار',
          darkMode: '🌙 وضع الليل',
          personal: 'معلومات شخصية',
          experience: 'خبرة عملية',
          education: 'التعليم',
          skills: 'المهارات',
          others: 'أخرى',
          personalInfo: '👤 المعلومات الشخصية',
          fullName: 'الاسم الكامل',
          namePlaceholder: 'الاسم الأول واسم العائلة',
          jobTitle: 'المسمى الوظيفي',
          titlePlaceholder: 'مطور Full Stack',
          phone: 'الهاتف',
          phonePlaceholder: '+966 50 123 4567',
          address: 'العنوان',
          addressPlaceholder: '123 شارع الملك, الرياض',
          profile: 'الملف الشخصي (ملخص)',
          summaryPlaceholder: 'صف بإيجاز خلفيتك ومهاراتك وأهدافك المهنية...',
          position: 'المنصب',
          positionPlaceholder: 'مطور Front-End',
          company: 'الشركة',
          companyPlaceholder: 'اسم الشركة',
          startDate: 'تاريخ البدء',
          endDate: 'تاريخ الانتهاء',
          currentJob: 'الوظيفة الحالية',
          description: 'الوصف',
          descriptionPlaceholder: 'صف مسؤولياتك وإنجازاتك (استخدم أفعال الحركة)',
          delete: 'حذف',
          addExperience: 'إضافة خبرة',
          degree: 'الشهادة',
          degreePlaceholder: 'ماجستير في علوم الحاسب',
          institution: 'المؤسسة التعليمية',
          institutionPlaceholder: 'جامعة باريس-ساكلاي',
          eduDescriptionPlaceholder: 'اذكر المشاريع، التخصصات أو التكريمات',
          addEducation: 'إضافة تعليم',
          technicalSkills: 'المهارات التقنية (مفصولة بفواصل)',
          techSkillsPlaceholder: 'JavaScript, React, Node.js, Python',
          softSkills: 'المهارات المهنية (المهارات الناعمة)',
          softSkillsPlaceholder: 'التواصل، القيادة، العمل الجماعي',
          languages: 'اللغات',
          selectLanguage: 'اختر لغة',
          proficiencyLevel: 'مستوى الإتقان',
          addLanguage: 'إضافة لغة',
          otherInfo: '📌 معلومات أخرى',
          certifications: 'الشهادات',
          certNamePlaceholder: 'اسم الشهادة',
          certIssuerPlaceholder: 'الجهة المانحة',
          certDatePlaceholder: 'تاريخ الحصول',
          addCertification: 'إضافة شهادة',
          projects: 'المشاريع الشخصية',
          projectNamePlaceholder: 'اسم المشروع',
          projectDescPlaceholder: 'وصف المشروع',
          addProject: 'إضافة مشروع',
          hobbies: 'الهوايات',
          hobbiesPlaceholder: 'السفر، التصوير، القراءة...',
          previous: 'السابق',
          next: 'التالي',
          generateCV: 'إنشاء السيرة الذاتية',
          cvPreview: '📄 معاينة السيرة الذاتية',
          atsFormat: 'صيغة ATS',
          modernFormat: 'حديث',
          creativeFormat: 'إبداعي',
          downloadPDF: 'تحميل PDF',
          previewProfile: 'الملف الشخصي',
          previewExperience: 'الخبرة العملية',
          previewEducation: 'التعليم',
          previewTechSkills: 'المهارات التقنية',
          previewSoftSkills: 'المهارات الناعمة',
          previewLanguages: 'اللغات',
          previewCertifications: 'الشهادات',
          previewProjects: 'المشاريع الشخصية',
          previewHobbies: 'الهوايات',
          present: 'حالي'
        }
      }
    };
  },
  computed: {
    currentTranslations() {
      return this.translations[this.selectedLanguage] || this.translations['fr'];
    }
  },
  watch: {
    technicalSkillsInput(newVal) {
      if (newVal.endsWith(',')) {
        this.addTechnicalSkill();
      }
    },
    softSkillsInput(newVal) {
      if (newVal.endsWith(',')) {
        this.addSoftSkill();
      }
    },
    hobbiesInput(newVal) {
      if (newVal.endsWith(',')) {
        this.addHobby();
      }
    }
  },
  created() {
    this.selectedLanguage = 'fr'; // Set default language to French
    // Initialize with one empty experience and education
    this.addExperience();
    this.addEducation();
    this.addLanguage();
  },
  methods: {
    changeLanguage() {
      // No need to do anything here as computed property will handle it
    },
    addTechnicalSkill() {
      const skills = this.technicalSkillsInput.split(',')
        .map(skill => skill.trim())
        .filter(skill => skill.length > 0);
      
      if (skills.length > 0) {
        this.cvData.skills.technical = [...new Set([...this.cvData.skills.technical, ...skills])];
        this.technicalSkillsInput = '';
      }
    },
    addSoftSkill() {
      const skills = this.softSkillsInput.split(',')
        .map(skill => skill.trim())
        .filter(skill => skill.length > 0);
      
      if (skills.length > 0) {
        this.cvData.skills.soft = [...new Set([...this.cvData.skills.soft, ...skills])];
        this.softSkillsInput = '';
      }
    },
    addHobby() {
      const hobbies = this.hobbiesInput.split(',')
        .map(hobby => hobby.trim())
        .filter(hobby => hobby.length > 0);
      
      if (hobbies.length > 0) {
        this.cvData.hobbies = [...new Set([...this.cvData.hobbies, ...hobbies])];
        this.hobbiesInput = '';
      }
    },
    removeSkill(type, index) {
      this.cvData.skills[type].splice(index, 1);
    },
    removeHobby(index) {
      this.cvData.hobbies.splice(index, 1);
    },
    addExperience() {
      this.cvData.experience.push({
        jobTitle: '',
        company: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      });
    },
    removeExperience(index) {
      if (this.cvData.experience.length > 1) {
        this.cvData.experience.splice(index, 1);
      } else {
        alert(this.currentTranslations.atLeastOneExperience || "Vous devez avoir au moins une expérience");
      }
    },
    toggleCurrentJob(index) {
      if (this.cvData.experience[index].current) {
        this.cvData.experience[index].endDate = '';
      }
    },
    addEducation() {
      this.cvData.education.push({
        degree: '',
        institution: '',
        startDate: '',
        endDate: '',
        description: ''
      });
    },
    removeEducation(index) {
      if (this.cvData.education.length > 1) {
        this.cvData.education.splice(index, 1);
      } else {
        alert(this.currentTranslations.atLeastOneEducation || "Vous devez avoir au moins une formation");
      }
    },
    addLanguage() {
      this.cvData.languages.push({
        language: '',
        proficiency: ''
      });
    },
    removeLanguage(index) {
      if (this.cvData.languages.length > 1) {
        this.cvData.languages.splice(index, 1);
      } else {
        alert(this.currentTranslations.atLeastOneLanguage || "Vous devez avoir au moins une langue");
      }
    },
    addCertification() {
      this.cvData.certifications.push({
        name: '',
        issuer: '',
        date: ''
      });
    },
    removeCertification(index) {
      this.cvData.certifications.splice(index, 1);
    },
    addProject() {
      this.cvData.projects.push({
        name: '',
        description: ''
      });
    },
    removeProject(index) {
      this.cvData.projects.splice(index, 1);
    },
    nextTab() {
      const currentIndex = this.tabs.findIndex(tab => tab.id === this.activeTab);
      if (currentIndex < this.tabs.length - 1) {
        this.activeTab = this.tabs[currentIndex + 1].id;
      }
    },
    prevTab() {
      const currentIndex = this.tabs.findIndex(tab => tab.id === this.activeTab);
      if (currentIndex > 0) {
        this.activeTab = this.tabs[currentIndex - 1].id;
      }
    },
    submitCV() {
      if (this.technicalSkillsInput) this.addTechnicalSkill();
      if (this.softSkillsInput) this.addSoftSkill();
      if (this.hobbiesInput) this.addHobby();
      
      this.showPreview = true;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    formatDate(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      const options = { month: 'short', year: 'numeric' };
      
      if (this.selectedLanguage === 'ar') {
        return date.toLocaleDateString('ar-EG', options);
      } else if (this.selectedLanguage === 'en') {
        return date.toLocaleDateString('en-US', options);
      } else {
        return date.toLocaleDateString('fr-FR', options);
      }
    },
    getProficiencyLevel(proficiency) {
      const levels = {
        'Débutant': 1,
        'Intermédiaire': 2,
        'Avancé': 3,
        'Courant': 4,
        'Bilingue': 5,
        'Natif': 5,
        'Beginner': 1,
        'Intermediate': 2,
        'Advanced': 3,
        'Fluent': 4,
        'Bilingual': 5,
        'Native': 5,
        'مبتدئ': 1,
        'متوسط': 2,
        'متقدم': 3,
        'طلاقة': 4,
        'ثنائي اللغة': 5,
        'اللغة الأم': 5
      };
      return levels[proficiency] || 0;
    },
    async generatePDF() {
      try {
        // Sélectionner l'élément d'aperçu CV
        const element = document.querySelector('.cv-preview');
        
        // Utiliser html2canvas pour capturer l'aperçu
        const canvas = await html2canvas(element, {
          scale: 2, // Augmenter la qualité
          logging: false,
          useCORS: true,
          allowTaint: true
        });
        
        // Convertir le canvas en image
        const imgData = canvas.toDataURL('image/png');
        
        // Calculer les dimensions du PDF
        const imgWidth = 210; // A4 en mm (largeur)
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        // Créer le PDF
        const doc = new jsPDF('p', 'mm', 'a4');
        doc.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
        
        // Télécharger le PDF
        doc.save(`${this.cvData.name.replace(' ', '_')}_CV.pdf`);
      } catch (error) {
        console.error('Erreur lors de la génération du PDF:', error);
        alert(this.currentTranslations.generateCVError || "Erreur lors de la génération du PDF. Veuillez réessayer.");
      }
    },
    resetForm() {
      if (confirm(this.currentTranslations.resetConfirm || 'Voulez-vous vraiment réinitialiser tout le formulaire ?')) {
        this.cvData = {
          name: '',
          title: '',
          email: '',
          phone: '',
          address: '',
          linkedin: '',
          summary: '',
          experience: [],
          education: [],
          skills: {
            technical: [],
            soft: []
          },
          languages: [],
          certifications: [],
          projects: [],
          hobbies: []
        };
        this.technicalSkillsInput = '';
        this.softSkillsInput = '';
        this.hobbiesInput = '';
        this.activeTab = 'personal';
        this.showPreview = false;
        
        // Re-add minimum required fields
        this.addExperience();
        this.addEducation();
        this.addLanguage();
      }
    },
    toggleTheme() {
      this.darkMode = !this.darkMode;
      if (this.darkMode) {
        document.documentElement.style.setProperty('--bg-color', '#1a1a1a');
        document.documentElement.style.setProperty('--text-color', '#f0f0f0');
        document.documentElement.style.setProperty('--card-bg', '#2d2d2d');
        document.documentElement.style.setProperty('--medium-gray', '#444');
      } else {
        document.documentElement.style.setProperty('--bg-color', '#f9f9f9');
        document.documentElement.style.setProperty('--text-color', '#333');
        document.documentElement.style.setProperty('--card-bg', '#fff');
        document.documentElement.style.setProperty('--medium-gray', '#e0e0e0');
      }
    }
  }
};
</script>

<style>
:root {
  --primary-color: #42b983;
  --primary-dark: #36996c;
  --secondary-color: #2c3e50;
  --accent-color: #ff7e67;
  --light-gray: #f5f5f5;
  --medium-gray: #e0e0e0;
  --dark-gray: #777;
  --error-color: #e74c3c;
  --bg-color: #f9f9f9;
  --text-color: #333;
  --card-bg: #fff;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.6;
  color: var(--text-color);
  background-color: var(--bg-color);
  font-size: 16px;
}

.cv-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: var(--secondary-color);
  color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  flex-wrap: wrap;
  gap: 1rem;
}

.app-nav h1 {
  font-size: 1.5rem;
  font-weight: 600;
}

.nav-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.language-select {
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid var(--medium-gray);
  background-color: var(--secondary-color);
  color: white;
}

.language-select option {
  background-color: white;
  color: var(--text-color);
}

.nav-btn {
  background-color: transparent;
  border: 1px solid white;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.9rem;
}

.nav-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.app-container {
  display: flex;
  flex: 1;
  padding: 1rem;
  gap: 1rem;
  flex-direction: column;
}

.form-section {
  flex: 1;
  width: 100%;
  background-color: var(--card-bg);
  border-radius: 8px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  height: fit-content;
}

.form-tabs {
  display: flex;
  margin-bottom: 1rem;
  border-bottom: 1px solid var(--medium-gray);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.form-tabs button {
  padding: 0.5rem 0.8rem;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  font-weight: 500;
  color: var(--dark-gray);
  transition: all 0.3s;
  white-space: nowrap;
  font-size: 0.9rem;
}

.form-tabs button.active-tab {
  color: var(--primary-color);
  border-bottom-color: var(--primary-color);
}

.cv-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-page {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: 500;
  font-size: 0.9rem;
}

.form-group input, 
.form-group textarea,
.form-group select {
  padding: 0.7rem;
  border: 1px solid var(--medium-gray);
  border-radius: 6px;
  font-size: 0.95rem;
  transition: border 0.3s;
  width: 100%;
}

.form-group input:focus, 
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(66, 185, 131, 0.2);
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.skill-tag {
  background-color: var(--primary-color);
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.skill-tag.soft {
  background-color: #6c5ce7;
}

.skill-tag.hobby {
  background-color: #00b894;
}

.remove-tag {
  cursor: pointer;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.3rem;
}

.language-item,
.certification-item,
.project-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.lang-select,
.proficiency-select {
  width: 100%;
}

.add-btn, .remove-btn {
  background-color: transparent;
  border: none;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.5rem 0.8rem;
  border-radius: 4px;
  transition: all 0.2s;
}

.add-btn {
  color: var(--primary-color);
  border: 1px dashed var(--primary-color);
  margin-top: 0.5rem;
}

.add-btn:hover {
  background-color: rgba(66, 185, 131, 0.1);
}

.add-btn.small {
  padding: 0.3rem 0.5rem;
  font-size: 0.8rem;
}

.remove-btn {
  color: var(--error-color);
  border: 1px dashed var(--error-color);
}

.remove-btn:hover {
  background-color: rgba(231, 76, 60, 0.1);
}

.remove-btn.small {
  padding: 0.3rem;
  font-size: 0.8rem;
}

.experience-item,
.education-item {
  padding: 1rem;
  border: 1px solid var(--medium-gray);
  border-radius: 6px;
  position: relative;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

.checkbox-label input {
  width: auto;
}

.form-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.submit-btn {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
  margin-left: auto;
  width: 100%;
}

.submit-btn:hover {
  background-color: var(--primary-dark);
}

.preview-section {
  flex: 1;
  width: 100%;
}

.preview-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1rem;
}

.template-select {
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid var(--medium-gray);
  width: 100%;
}

.pdf-btn {
  background-color: var(--secondary-color);
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
  width: 100%;
}

.pdf-btn:hover {
  background-color: #1a2a3a;
}

.cv-preview {
  background-color: var(--card-bg);
  border-radius: 8px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  min-height: auto;
  overflow-x: auto;
}

.cv-preview.dark-preview {
  background-color: #2d2d2d;
  color: #f0f0f0;
}

.ats-template {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cv-header {
  text-align: center;
  margin-bottom: 1rem;
}

.cv-header h1 {
  font-size: 1.5rem;
  color: var(--secondary-color);
  margin-bottom: 0.5rem;
}

.cv-header h2 {
  font-size: 1.1rem;
  color: var(--primary-color);
  margin-bottom: 1rem;
}

.contact-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--dark-gray);
}

.cv-section {
  margin-bottom: 1.5rem;
}

.cv-section h3 {
  font-size: 1rem;
  color: var(--secondary-color);
  border-bottom: 2px solid var(--primary-color);
  padding-bottom: 0.3rem;
  margin-bottom: 0.8rem;
  text-transform: uppercase;
}

.experience-item,
.education-item {
  margin-bottom: 1.2rem;
}

.exp-header,
.edu-header {
  display: flex;
  flex-direction: column;
  margin-bottom: 0.5rem;
}

.exp-date,
.edu-date {
  color: var(--dark-gray);
  font-size: 0.9rem;
  margin-top: 0.3rem;
}

.exp-description,
.edu-description {
  font-size: 0.95rem;
  line-height: 1.5;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-item {
  background-color: var(--light-gray);
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

.skill-item.soft {
  background-color: #e0e0ff;
}

.hobbies-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.hobby-item {
  background-color: #e0f5ee;
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

/* Styles modern template */
.modern-template {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.modern-header {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1rem;
}

.modern-header h1 {
  font-size: 1.5rem;
  color: var(--secondary-color);
  margin-bottom: 0.3rem;
}

.modern-header h2 {
  font-size: 1.1rem;
  color: var(--primary-color);
}

.modern-contact {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--dark-gray);
}

.modern-section {
  margin-bottom: 1.5rem;
}

.modern-section h3 {
  font-size: 1rem;
  color: var(--secondary-color);
  border-bottom: 1px solid var(--primary-color);
  padding-bottom: 0.3rem;
  margin-bottom: 0.8rem;
}

.modern-item {
  margin-bottom: 1rem;
}

.modern-item-header {
  display: flex;
  flex-direction: column;
  margin-bottom: 0.3rem;
}

.modern-item-date {
  color: var(--dark-gray);
  font-size: 0.8rem;
  margin-top: 0.2rem;
}

.modern-item-subheader {
  font-style: italic;
  color: var(--dark-gray);
  margin-bottom: 0.5rem;
}

.modern-item-description {
  font-size: 0.9rem;
  line-height: 1.5;
}

.modern-skills {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.modern-skills li {
  background-color: var(--light-gray);
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

.modern-skills.soft li {
  background-color: #e0e0ff;
}

.modern-languages {
  list-style: none;
}

.modern-languages li {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.modern-hobbies {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.modern-hobbies li {
  background-color: #e0f5ee;
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

/* Styles creative template */
.creative-template {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.creative-header {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid var(--primary-color);
}

.creative-name h1 {
  font-size: 1.5rem;
  color: var(--secondary-color);
  margin-bottom: 0.3rem;
}

.creative-name h2 {
  font-size: 1.1rem;
  color: var(--primary-color);
}

.creative-contact {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--dark-gray);
}

.creative-contact span {
  margin-right: 0.5rem;
}

.creative-section {
  margin-bottom: 1.5rem;
}

.creative-section h3 {
  font-size: 1rem;
  color: var(--secondary-color);
  margin-bottom: 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.creative-item {
  margin-bottom: 1rem;
  padding-left: 1rem;
  border-left: 2px solid var(--primary-color);
}

.creative-item-header {
  display: flex;
  flex-direction: column;
  margin-bottom: 0.5rem;
}

.creative-item-header strong {
  font-weight: bold;
}

.creative-item-header em {
  font-style: italic;
  color: var(--dark-gray);
}

.creative-item-date {
  color: var(--dark-gray);
  font-size: 0.8rem;
  margin-top: 0.2rem;
}

.creative-item-description {
  font-size: 0.9rem;
  line-height: 1.5;
}

.creative-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.creative-skill {
  background-color: var(--light-gray);
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

.creative-skills.soft .creative-skill {
  background-color: #e0e0ff;
}

.creative-languages {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.creative-language {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.creative-proficiency {
  display: flex;
  gap: 0.2rem;
}

.creative-proficiency div {
  width: 0.8rem;
  height: 0.8rem;
  border: 1px solid var(--primary-color);
  border-radius: 50%;
}

.creative-proficiency .filled {
  background-color: var(--primary-color);
}

.creative-hobbies {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.creative-hobby {
  background-color: #e0f5ee;
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

/* Styles pour le mode sombre */
.dark-preview .cv-header h1,
.dark-preview .cv-header h2,
.dark-preview .cv-section h3,
.dark-preview .modern-header h1,
.dark-preview .modern-section h3,
.dark-preview .creative-name h1,
.dark-preview .creative-section h3 {
  color: #f0f0f0;
}

.dark-preview .exp-date,
.dark-preview .edu-date,
.dark-preview .contact-info,
.dark-preview .modern-contact,
.dark-preview .modern-item-date,
.dark-preview .modern-item-subheader,
.dark-preview .creative-contact,
.dark-preview .creative-item-date,
.dark-preview .creative-item-header em {
  color: #bbb;
}

.dark-preview .skill-item,
.dark-preview .modern-skills li,
.dark-preview .creative-skill {
  background-color: #3a3a3a;
  color: #f0f0f0;
}

.dark-preview .skill-item.soft,
.dark-preview .modern-skills.soft li,
.dark-preview .creative-skills.soft .creative-skill {
  background-color: #4a3a7a;
}

.dark-preview .hobby-item,
.dark-preview .modern-hobbies li,
.dark-preview .creative-hobby {
  background-color: #2a4a3a;
  color: #f0f0f0;
}

/* RTL support for Arabic */
[dir="rtl"] {
  direction: rtl;
  text-align: right;
}

[dir="rtl"] .form-tabs {
  flex-direction: row-reverse;
}

[dir="rtl"] .form-row {
  flex-direction: row-reverse;
}

[dir="rtl"] .language-item,
[dir="rtl"] .certification-item {
  flex-direction: row-reverse;
}

[dir="rtl"] .modern-item-header,
[dir="rtl"] .modern-languages li,
[dir="rtl"] .creative-item-header,
[dir="rtl"] .creative-language {
  flex-direction: row-reverse;
}

@media (min-width: 768px) {
  .app-nav {
    padding: 1rem 2rem;
    flex-wrap: nowrap;
  }
  
  .app-container {
    flex-direction: row;
    padding: 2rem;
  }
  
  .form-section {
    max-width: 600px;
    padding: 1.5rem;
  }
  
  .form-row {
    flex-direction: row;
  }
  
  .form-row .form-group {
    flex: 1;
  }
  
  .language-item,
  .certification-item {
    flex-direction: row;
    align-items: center;
  }
  
  .lang-select {
    flex: 2;
  }
  
  .proficiency-select {
    flex: 1.5;
  }
  
  .submit-btn {
    width: auto;
  }
  
  .preview-section {
    max-width: 700px;
    position: sticky;
    top: 1rem;
  }
  
  .preview-actions {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  
  .template-select {
    width: auto;
  }
  
  .pdf-btn {
    width: auto;
  }
  
  .cv-preview {
    min-height: 1000px;
  }
  
  .cv-header h1 {
    font-size: 1.8rem;
  }
  
  .cv-header h2 {
    font-size: 1.2rem;
  }
  
  .contact-info {
    flex-direction: row;
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .exp-header,
  .edu-header {
    flex-direction: row;
    justify-content: space-between;
    flex-wrap: wrap;
  }
  
  .exp-date,
  .edu-date {
    margin-top: 0;
  }
  
  .modern-header {
    flex-direction: row;
    justify-content: space-between;
  }
  
  .modern-contact {
    text-align: right;
  }
  
  .modern-columns {
    display: flex;
    gap: 2rem;
  }
  
  .modern-main {
    flex: 2;
  }
  
  .modern-sidebar {
    flex: 1;
  }
  
  .modern-item-header {
    flex-direction: row;
    justify-content: space-between;
  }
  
  .modern-item-date {
    margin-top: 0;
  }
  
  .creative-header {
    flex-direction: row;
    justify-content: space-between;
  }
  
  .creative-content {
    display: flex;
    gap: 2rem;
  }
  
  .creative-main {
    flex: 2;
  }
  
  .creative-sidebar {
    flex: 1;
  }
}
</style>