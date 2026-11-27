const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const code = fs.readFileSync(require('node:path').join(__dirname, './index.html'), 'utf8').split('<script>')[1].split('</script>')[0];
const fake = {innerHTML:'', textContent:'',querySelector:()=>({focus(){}}),addEventListener(){}};
const ctx = vm.createContext({URL, window:{}, document:{querySelector:()=>fake}});
vm.runInContext(code, ctx);
const cases = [
 ['knownEntry','known'], ['example','pause'], ['"gov.br"','unknown'],
 ['"https://www.gov.br.example/consulta"','pause'],
 ['"https://www.gov.br@acesso-conta.example/"','pause'],
 ['"javascript:alert(1)"','unknown'],
 ['"https://www.gov.br/"','pause']
];
for (const [input, expected] of cases) assert.equal(vm.runInContext('inspect('+input+').state',ctx), expected);
for (const [call, label] of [["guide(1)","Estou com dificuldade para gerar o código"],["guide(2)","Iniciar recuperação"],["crop()","Não dá para indicar um botão"],["finish()","Abrir o passo a passo oficial"]]) {
 vm.runInContext(call,ctx); assert.ok(fake.innerHTML.includes(label));
}
vm.runInContext('crop()',ctx);assert.ok(!fake.innerHTML.includes('class="target"'));
console.log('12 verificações de regras e estados passaram.');
