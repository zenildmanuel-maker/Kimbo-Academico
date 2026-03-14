import { auth, db } from './firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

/**
 * Função para registar um novo aluno no Kimbo Académico
 */
export async function registarAluno(nome, email, senha, provincia, instituicao, curso) {
  try {
    // 1. Criar o utilizador no Firebase Auth (Sistema de Login)
    const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
    const user = userCredential.user;

    // 2. Guardar os dados extras no Cloud Firestore (Base de Dados)
    // Usamos a coleção 'usuarios' como pediste
    await setDoc(doc(db, 'usuarios', user.uid), {
      uid: user.uid,
      nome: nome,
      email: email,
      provincia: provincia,
      instituicao: instituicao,
      curso: curso,
      dataRegisto: serverTimestamp()
    });

    // 3. Mensagem de sucesso
    alert('Bem-vindo ao Kimbo!');
    
    return { success: true, user };
  } catch (error) {
    // 4. Em caso de erro, explicamos o que aconteceu
    let mensagemErro = 'Ocorreu um erro ao registar.';
    
    if (error.code === 'auth/email-already-in-use') {
      mensagemErro = 'Este e-mail já está a ser usado por outro aluno.';
    } else if (error.code === 'auth/weak-password') {
      mensagemErro = 'A senha é muito fraca. Usa pelo menos 6 caracteres.';
    } else if (error.code === 'auth/invalid-email') {
      mensagemErro = 'O formato do e-mail não é válido.';
    }

    alert('Erro: ' + mensagemErro);
    return { success: false, error: mensagemErro };
  }
}
