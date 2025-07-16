<template>
  <div class="chatbot">
    <div v-for="(message, index) in messages" :key="index">
      <p><strong>{{ message.sender }}:</strong> {{ message.text }}</p>
    </div>
    <input v-model="currentMessage" @keyup.enter="sendMessage">
  </div>
</template>

<script>
export default {
  data() {
    return {
      messages: [
        { sender: 'Bot', text: 'Bonjour ! Commençons par votre nom complet.' }
      ],
      currentMessage: '',
      currentStep: 'nom'
    }
  },
  methods: {
    sendMessage() {
      // Ajoute le message de l'utilisateur
      this.messages.push({
        sender: 'Vous',
        text: this.currentMessage
      });

      // Traitement des réponses
      switch(this.currentStep) {
        case 'nom':
          this.cvData.nom = this.currentMessage;
          this.botReply('Quel est votre prénom ?');
          this.currentStep = 'prenom';
          break;
        case 'prenom':
          this.cvData.prenom = this.currentMessage;
          this.botReply('Quel est votre email ?');
          this.currentStep = 'email';
          break;
        // Ajoutez tous les autres cas ici...
      }

      this.currentMessage = '';
    },
    botReply(text) {
      this.messages.push({
        sender: 'Bot',
        text: text
      });
    }
  }
}
</script>