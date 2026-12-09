<style>
    .question {
      margin: 10px;
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 5px;
    }

</style>
<template>
    <div class="question" v-for="q in quizLocale.file.quizzes" :key="q.id" :lang="quizLocale.lang" :dir="quizLocale.dir">
      <router-link
        
        :key="q.id"
        :to="`quiz/${q.id}`"
        class="link"
      >
        {{ q.title }}
      </router-link>
    </div>
  </template>
  
  <script>
  export default {
    name: "QuizzesComponent",
    inject: ["quizLocale"],
  };
  </script>