/* ==========================================================================
           1. CONTEÚDO EXCLUSIVO DA ÁREA DE ESTUDOS (BASEADO NOS 4 ARQUIVOS ANEXADOS)
           ========================================================================== */
        const STUDY_MODULES = [{
                id: 'mod-personalidade',
                title: '1. Início da Personalidade e Teorias do Nascituro',
                badge: 'Arts. 1º e 2º CC',
                summary: 'Conceito de personalidade civil, capacidade de direito, marco inicial (nascimento com vida) e as três teorias jurídicas sobre a condição do nascituro.',
                blocks: [{
                        heading: 'O Ponto de Partida Legal (Código Civil de 2002)',
                        content: `
                            <ul class="list-disc pl-5 space-y-2">
                                <li><strong>Personalidade Civil:</strong> É a aptidão genérica para ser sujeito de direitos e deveres na ordem civil.</li>
                                <li><strong>Art. 1º do CC/2002:</strong> "Toda pessoa é capaz de direitos e deveres na ordem civil." Trata-se da <em>Capacidade de Direito (ou de Gozo)</em>, inerente a todo ser humano, universal e incondicional, que independe de discernimento ou plenitude neurológica.</li>
                                <li><strong>Art. 2º do CC/2002:</strong> "A personalidade civil da pessoa começa do nascimento com vida; mas a lei põe a salvo, desde a concepção, os direitos do nascituro."</li>
                                <li><strong>Nascituro:</strong> É o ser já concebido e ainda em gestação. O registro civil documenta o nascimento. Na sucessão hereditária, o filho já concebido na data da morte do autor da herança pode herdar se nascer com vida (Arts. 1.784 e 1.798 do CC).</li>
                            </ul>
                        `
                    },
                    {
                        heading: 'Matriz Comparativa: As 3 Teorias do Nascituro',
                        table: {
                            headers: ['Teoria', 'Início da Personalidade', 'Proteção e Direitos',
                                'Status Doutrinário / Jurisprudencial'
                            ],
                            rows: [
                                ['Natalista', 'Nascimento com vida',
                                    'Antes do nascimento há mera expectativa de direito; a lei apenas resguarda a posição jurídica do concebido.',
                                    'Doutrina Clássica / Tradicional (leitura literal da 1ª parte do Art. 2º).'
                                ],
                                ['Personalidade Condicional', 'Concepção (sob condição)',
                                    'A concepção estabelece posição jurídica cuja consolidação (especialmente patrimonial) depende de condição suspensiva: o nascimento com vida.',
                                    'Posição Intermediária.'
                                ],
                                ['Concepcionista', 'Concepção',
                                    'Direitos da personalidade são garantidos imediatamente desde a concepção; certos efeitos patrimoniais podem depender do nascimento com vida.',
                                    'Majoritária na jurisprudência recente do STJ (ex: REsp 1.415.727/SC e REsp 931.556/RS).'
                                ]
                            ]
                        }
                    },
                    {
                        heading: 'Jurisprudência Destacada nos Materiais (STJ)',
                        content: `
                            <div class="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 space-y-2">
                                <p><strong>REsp 1.415.727/SC (DPVAT):</strong> O STJ valorizou a titularidade de direitos do nascituro e aproximou-se da teoria concepcionista ao reconhecer indenização do seguro DPVAT pela morte de nascituro.</p>
                                <p><strong>REsp 931.556/RS (Dano Moral por Morte do Pai):</strong> A Terceira Turma do STJ reconheceu a compensação por danos morais ao filho já concebido quando o pai faleceu, afastando a redução do valor apenas pelo fato de ele ainda não ter nascido à época do óbito.</p>
                            </div>
                        `
                    }
                ],
                bizu: 'Art. 2º CC possui DOIS marcos: Nascimento com vida = início da personalidade civil; Concepção = proteção aos direitos do nascituro.'
            },
            {
                id: 'mod-adpf54',
                title: '2. Anencefalia e a ADPF 54 (STF, 2012)',
                badge: 'STF • 8x2 • Atipicidade',
                summary: 'Interrupção terapêutica da gestação de feto anencéfalo, ponderação de princípios constitucionais, laicidade estatal e efeitos do julgamento.',
                blocks: [{
                        heading: 'Diagnóstico Médico e o Paradoxo Penal',
                        content: `
                            <ul class="list-disc pl-5 space-y-2">
                                <li><strong>Anencefalia:</strong> Má-formação congênita letal caracterizada pela ausência parcial ou total do encéfalo e da calota craniana. Gera inviabilidade absoluta de vida extrauterina autônoma (não há potencialidade de vida, mas certeza de morte).</li>
                                <li><strong>Código Penal (1940) — Art. 128:</strong> Prevê duas excludentes de ilicitude para o aborto: <em>Aborto Necessário</em> (inciso I — não há outro meio de salvar a vida da gestante) e <em>Aborto Humanitário/Sentimental</em> (inciso II — gravidez resultante de estupro, mediante consentimento). O CP de 1940 não previa o ultrassom nem a anencefalia.</li>
                                <li><strong>A Ferramenta Constitucional:</strong> Em 2012, por <strong>8 votos a 2</strong>, o STF julgou procedente a <strong>ADPF 54</strong> (proposta pela CNTS — Confederação Nacional dos Trabalhadores na Saúde), sob relatoria do <strong>Ministro Marco Aurélio</strong>.</li>
                            </ul>
                        `
                    },
                    {
                        heading: 'Fundamentos da Decisão do STF (Placar 8 x 2)',
                        content: `
                            <ul class="list-disc pl-5 space-y-2">
                                <li><strong>Tese da Atipicidade da Conduta:</strong> A antecipação terapêutica do parto de feto anencéfalo <strong>não configura crime de aborto</strong> (arts. 124, 126 e 128 do CP), pois o tipo penal tutela a vida potencial, inexistente na anencefalia.</li>
                                <li><strong>Dispensa de Autorização Judicial:</strong> Não exige alvará ou ordem judicial prévia; basta o diagnóstico médico inequívoco comprovando a anomalia e a escolha da gestante.</li>
                                <li><strong>Ponderação Constitucional:</strong> Prevalecem a dignidade da pessoa humana da mulher, sua autonomia da vontade, liberdade sexual e reprodutiva, saúde física e psíquica e o <strong>princípio da laicidade do Estado (Art. 19, I, CF)</strong> — impedindo a imposição de convicções morais ou religiosas privadas. O Min. Marco Aurélio destacou que obrigar a manter tal gestação assemelha-se à tortura ("cárcere privado em seu próprio corpo").</li>
                                <li><strong>Eficácia e Efeitos Penais:</strong> Possui eficácia <em>erga omnes</em> e efeito vinculante (Art. 10, § 3º, Lei nº 9.882/1999). Embora os slides associem os efeitos à retroatividade benéfica (<em>lex mitior</em>), o material técnico alerta que o julgamento da ADPF não desfaz automaticamente cada sentença condenatória definitiva anterior, exigindo a providência processual cabível no caso concreto.</li>
                            </ul>
                        `
                    }
                ],
                bizu: 'Na ADPF 54, a interrupção NÃO é excludente de ilicitude do Art. 128 CP; é ATIPICIDADE da conduta! E dispensa alvará judicial.'
            },
            {
                id: 'mod-morte',
                title: '3. Fim da Personalidade e Morte Encefálica',
                badge: 'Art. 6º CC • Lei 9.434/97',
                summary: 'Término da existência da pessoa natural, critério legal de morte encefálica, protocolo do CFM e a analogia do STF com a ADPF 54.',
                blocks: [{
                        heading: 'Art. 6º do Código Civil e Lei de Transplantes',
                        content: `
                            <ul class="list-disc pl-5 space-y-2">
                                <li><strong>Art. 6º do CC/2002:</strong> "A existência da pessoa natural termina com a morte." O Código Civil delega à ciência e à legislação especial a definição do momento exato da morte.</li>
                                <li><strong>Art. 3º da Lei nº 9.434/1997 (Lei de Transplantes):</strong> Define que o marco legal definitivo da morte é a <strong>Morte Encefálica</strong> — a perda completa e irreversível das funções encefálicas (córtex e tronco cerebral), constatada e registrada por <strong>dois médicos</strong> não participantes das equipes de remoção e transplante.</li>
                                <li><strong>Batimentos por Aparelhos:</strong> A perda irreversível das funções encefálicas pode coexistir com batimentos cardíacos mantidos artificialmente por suporte intensivo. Sem encéfalo funcional, cessa a personalidade jurídica.</li>
                            </ul>
                        `
                    },
                    {
                        heading: 'Protocolo de Constatação (Resolução CFM nº 2.173/2017)',
                        table: {
                            headers: ['Etapa (Step)', 'Procedimento Obrigatório', 'Finalidade Jurídico-Médica'],
                            rows: [
                                ['Step 1: Isenção',
                                    'Exame realizado por 2 médicos diferentes, alheios às equipes de remoção ou transplante.',
                                    'Evitar conflito de interesses e garantir imparcialidade.'
                                ],
                                ['Step 2: Exame Clínico',
                                    'Dois exames clínicos avaliando detalhadamente os reflexos do tronco encefálico (pupilar, córneo-palpebral, etc.).',
                                    'Comprovar ausência clínica de funções do tronco cerebral.'
                                ],
                                ['Step 3: Teste de Apneia', 'Realização de teste específico de apneia.',
                                    'Comprovar ausência de movimentos respiratórios espontâneos.'
                                ],
                                ['Step 4: Exame Complementar',
                                    'Exame gráfico/imagem (ex: ausência de fluxo sanguíneo/perfusão, atividade metabólica ou atividade elétrica cerebral).',
                                    'Prova documental objetiva da morte encefálica.'
                                ]
                            ]
                        }
                    },
                    {
                        heading: 'A Grande Analogia do STF e a ADI 3.510',
                        content: `
                            <p><strong>Analogia na ADPF 54 (Mins. Ayres Britto, Rosa Weber, Celso de Mello):</strong> Se o marco legal do fim da vida é a cessação da atividade cerebral (Lei 9.434/97), um feto anencéfalo que não desenvolveu massa encefálica e jamais terá atividade cerebral equivale, por analogia jurídica, a um <em>"natimorto cerebral"</em>.</p>
                            <p class="mt-2"><strong>Embriões Congelados (ADI 3.510):</strong> Questão distinta da ADPF 54. Na ADI 3.510, o STF analisou a constitucionalidade da pesquisa com células-tronco embrionárias obtidas de embriões produzidos por fertilização <em>in vitro</em> (Art. 5º da Lei de Biossegurança).</p>
                        `
                    }
                ],
                bizu: 'Morte legal = Morte Encefálica (Lei 9.434/97). Exige 2 médicos isentos + 2 exames clínicos + teste de apneia + exame complementar (Res. CFM 2.173/2017).'
            },
            {
                id: 'mod-capacidade',
                title: '4. Teoria das Incapacidades e Estatuto da Pessoa com Deficiência',
                badge: 'Arts. 3º e 4º CC • Lei 13.146/15',
                summary: 'Capacidade de direito vs. capacidade de fato, incapacidade absoluta, incapacidade relativa, sanções de invalidade e mudanças do EPD.',
                blocks: [{
                        heading: 'Capacidade de Direito vs. Capacidade de Fato',
                        content: `
                            <ul class="list-disc pl-5 space-y-2">
                                <li><strong>Capacidade de Direito (ou de Gozo — Art. 1º):</strong> Aptidão intrínseca de toda pessoa para titularizar direitos e deveres. É universal e inderrogável (ex: um recém-nascido pode herdar um imóvel).</li>
                                <li><strong>Capacidade de Fato (ou de Exercício):</strong> Aptidão legal para exercer pessoalmente os atos da vida civil. A restrição legal a esse exercício pessoal denomina-se <strong>Incapacidade Civil</strong>.</li>
                            </ul>
                        `
                    },
                    {
                        heading: 'Quadro Comparativo: Incapacidade Absoluta vs. Relativa',
                        table: {
                            headers: ['Critério', 'Incapacidade Absoluta (Art. 3º CC)',
                                'Incapacidade Relativa (Art. 4º CC)'
                            ],
                            rows: [
                                ['Quem são?', 'APENAS os menores de 16 anos.',
                                    'I) Maiores de 16 e menores de 18 anos; II) Ébrios habituais e viciados em tóxico; III) Aqueles que, por causa transitória ou permanente, não puderem exprimir sua vontade; IV) Pródigos.'
                                ],
                                ['Mecanismo de Proteção',
                                    'Representação (pais ou tutores atuam em nome do incapaz, substituindo sua vontade).',
                                    'Assistência (assistente atua ao lado do incapaz, integrando sua vontade e assinando em conjunto).'
                                ],
                                ['Sanção (Vício do Ato)',
                                    'NULO de pleno direito — Nulidade Absoluta (Art. 166, I, CC).',
                                    'ANULÁVEL — Nulidade Relativa (Art. 171, I, CC).'
                                ],
                                ['Exceções / Regras Especiais',
                                    'Não há atos negociais pessoais válidos sem representação.',
                                    'Podem praticar sozinhos certos atos: testar a partir dos 16 anos (Art. 1.860, p.ú.), ser testemunha (Art. 228, I) e ser mandatário (Art. 666). Pelo Art. 180, o menor entre 16 e 18 anos que oculta dolosamente a idade não pode invocá-la para se eximir de obrigação.'
                                ]
                            ]
                        }
                    },
                    {
                        heading: 'Quebra de Paradigma: Estatuto da Pessoa com Deficiência (Lei nº 13.146/2015)',
                        content: `
                            <ul class="list-disc pl-5 space-y-2">
                                <li><strong>Regra Matriz (Art. 6º do EPD):</strong> A pessoa com deficiência deixou de ser considerada absolutamente incapaz. Presume-se sua <strong>capacidade civil plena</strong>.</li>
                                <li><strong>Curatela Excepcional (Arts. 84 e 85 do EPD):</strong> A curatela passou a ser medida extraordinária, proporcional e pelo menor tempo possível, restrita exclusivamente a <strong>atos de natureza patrimonial e negocial</strong> (não alcança direitos existenciais como casar ou ter filhos).</li>
                                <li><strong>Tomada de Decisão Apoiada (Art. 1.783-A do CC):</strong> Instituto em que a pessoa com deficiência escolhe pelo menos <strong>dois apoiadores</strong> de sua confiança para auxiliá-la na tomada de decisões sobre atos da vida civil, mantendo a titularidade da decisão com a própria pessoa.</li>
                            </ul>
                        `
                    }
                ],
                bizu: 'Absolutamente incapaz (Art. 3º) = SÓ menor de 16 anos -> Representação -> NULO (Art. 166, I). Relativamente incapaz (Art. 4º) -> Assistência -> ANULÁVEL (Art. 171, I).'
            },
            {
                id: 'mod-emancipacao',
                title: '5. Maioridade Civil, Emancipação e Casos Práticos',
                badge: 'Art. 5º CC • Casos Resolvidos',
                summary: 'Cessação da menoridade aos 18 anos, as 6 hipóteses de emancipação, princípio da irrevogabilidade e gabarito dos casos práticos.',
                blocks: [{
                        heading: 'Maioridade (Art. 5º, caput) e as Hipóteses de Emancipação (Art. 5º, Parágrafo Único)',
                        content: `
                            <p class="mb-3">A menoridade cessa aos <strong>18 anos completos</strong>, quando a pessoa fica habilitada à prática de todos os atos da vida civil. Antes disso, cessa a incapacidade pela <strong>emancipação</strong>:</p>
                            <ul class="list-disc pl-5 space-y-2">
                                <li><strong>1. Voluntária (Inciso I, 1ª parte):</strong> Concessão dos pais (ou de um deles na falta do outro), mediante <strong>instrumento público (escritura pública)</strong>, independentemente de homologação judicial, desde que o menor tenha <strong>16 anos completos</strong>. Documento particular é nulo.</li>
                                <li><strong>2. Judicial (Inciso I, 2ª parte):</strong> Concedida por sentença do juiz, ouvido o tutor, se o menor sob tutela tiver <strong>16 anos completos</strong>. (Tanto a voluntária quanto a judicial exigem registro no cartório civil — Art. 9º, II, CC).</li>
                                <li><strong>3. Casamento (Inciso II):</strong> Casamento válido emancipa automaticamente. A idade núbil mínima é de <strong>16 anos</strong> com autorização dos pais/representantes (Art. 1.517), sendo vedado o casamento abaixo dos 16 anos (Art. 1.520, alterado pela Lei 13.811/19).</li>
                                <li><strong>4. Emprego Público Efetivo (Inciso III):</strong> Exercício de emprego público efetivo.</li>
                                <li><strong>5. Colação de Grau em Ensino Superior (Inciso IV):</strong> Exige a conclusão e colação de grau em curso de ensino superior (mera aprovação no vestibular ou matrícula não emancipa).</li>
                                <li><strong>6. Economia Própria (Inciso V):</strong> Pelo estabelecimento civil ou comercial, ou pela existência de relação de emprego, desde que, em função deles, o menor com <strong>16 anos completos</strong> tenha economia própria.</li>
                            </ul>
                            <p class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm"><strong>Princípio da Irrevogabilidade:</strong> A emancipação regularmente adquirida é definitiva e irrevogável. Não se retorna à incapacidade se a causa posterior cessar (ex: divórcio, demissão, falência). Só há retorno se o próprio ato gerador for invalidado/anulado (observado eventual casamento putativo — Art. 1.561 CC).</p>
                        `
                    },
                    {
                        heading: 'Síntese dos 3 Casos Práticos dos Arquivos',
                        content: `
                            <div class="space-y-3">
                                <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                                    <h4 class="font-bold text-blue-600 dark:text-blue-400">Caso 1: Mariana, Lucas (Nascituro) e o Acidente de Trânsito</h4>
                                    <p class="text-sm mt-1">Carlos avançou sinal vermelho e matou Pedro quando Lucas estava no 5º mês de gestação. <strong>Solução:</strong> Pela teoria natalista estrita, Lucas ainda não teria personalidade civil antes de nascer, embora o Art. 2º resguarde direitos desde a concepção. Pela teoria concepcionista, Lucas já titulariza direitos da personalidade e sofre dano moral próprio pela privação da convivência paterna (arts. 186 e 927 CC). No <strong>REsp 931.556/RS</strong>, o STJ reconheceu compensação moral própria ao filho já concebido ao tempo da morte do pai.</p>
                                </div>
                                <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                                    <h4 class="font-bold text-blue-600 dark:text-blue-400">Caso 2: Fabiana, o Hospital Público Municipal e a ADPF 54</h4>
                                    <p class="text-sm mt-1">Hospital negou antecipação terapêutica do parto de feto anencéfalo (4º mês) alegando falta de previsão no Art. 128 CP, exigência de alvará judicial e objeção religiosa. <strong>Solução:</strong> Todas as recusas são inconstitucionais. Pela ADPF 54, a conduta é <strong>atípica</strong>, dispensa ordem judicial prévia (basta laudo médico) e o hospital público não pode impor objeção religiosa devido à <strong>laicidade do Estado (Art. 19, I, CF)</strong>, prevalecendo a dignidade, saúde e autonomia reprodutiva de Fabiana.</p>
                                </div>
                                <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                                    <h4 class="font-bold text-blue-600 dark:text-blue-400">Caso 3: Clarice e Maria (46º Exame OAB — FGV)</h4>
                                    <p class="text-sm mt-1">Clarice (17 anos) casou-se com autorização dos pais; Maria (17 anos) foi aprovada no vestibular e iniciou aulas de Medicina. <strong>Solução:</strong> Clarice tornou-se plenamente capaz por emancipação legal pelo casamento (Art. 5º, p.ú., II), sem necessidade de homologação judicial posterior. Maria permanece <strong>relativamente incapaz</strong>, pois o Art. 5º, p.ú., IV exige colação de grau, e não apenas matrícula/início de curso superior.</p>
                                </div>
                            </div>
                        `
                    }
                ],
                bizu: 'Voluntária = Escritura Pública (sem juiz) + 16 anos. Judicial = Sentença (tutelado) + 16 anos. Faculdade = Só COLAÇÃO DE GRAU emancipa!'
            }
        ];

        /* ==========================================================================
           2. BANCO DE 60 QUESTÕES INÉDITAS (20 FÁCIL, 20 MÉDIO, 20 DIFÍCIL)
           Fundamentadas EXCLUSIVAMENTE nos arquivos anexados.
           Cada alternativa possui ID permanente (ALT_001 a ALT_004).
           ========================================================================== */
        const QUESTIONS_DB = [
            // ==================== NÍVEL FÁCIL (QUESTÕES 01 A 20) ====================
            {
                id: 1,
                level: 'facil',
                subject: 'Início da Personalidade',
                statement: 'Nos termos literais do artigo 2º do Código Civil brasileiro de 2002, qual é o marco jurídico que dá início à personalidade civil da pessoa natural?',
                options: [{
                        id: 'ALT_001',
                        text: 'O nascimento com vida, resguardando-se desde a concepção os direitos do nascituro.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A concepção intrauterina, momento em que se adquire plena capacidade de exercício.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O registro civil de nascimento lavrado em cartório de registro das pessoas naturais.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A completa formação do sistema nervoso central e da calota craniana durante a gestação.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O artigo 2º do Código Civil de 2002 estabelece expressamente que "a personalidade civil da pessoa começa do nascimento com vida; mas a lei põe a salvo, desde a concepção, os direitos do nascituro".',
                wrongReasons: {
                    'ALT_002': 'A concepção marca a proteção legal aos direitos do nascituro, mas a literalidade do Art. 2º fixa o início da personalidade civil no nascimento com vida.',
                    'ALT_003': 'Conforme o material de estudo, o registro apenas documenta o nascimento, não sendo o ato constitutivo do início da personalidade civil.',
                    'ALT_004': 'O Código Civil não condiciona o início geral da personalidade à formação craniana, mas ao nascimento com vida.'
                },
                bizu: 'Art. 2º CC: Nasceu com vida = começou a personalidade civil. Concebeu = lei põe a salvo os direitos do nascituro.'
            },
            {
                id: 2,
                level: 'facil',
                subject: 'Início da Personalidade',
                statement: 'De acordo com o artigo 1º do Código Civil de 2002 e a estrutura conceitual apresentada nos materiais de aula, o que caracteriza a chamada "Capacidade de Direito" (ou de gozo)?',
                options: [{
                        id: 'ALT_001',
                        text: 'A aptidão genérica e inerente a toda pessoa para adquirir direitos e contrair deveres na ordem civil.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A aptidão exclusiva dos maiores de 18 anos para praticar pessoalmente negócios jurídicos patrimoniais.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O poder concedido aos pais ou tutores para substituir a vontade dos menores de 16 anos.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A habilitação extraordinária obtida por meio da emancipação voluntária ou judicial.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Segundo o Art. 1º do CC/2002 ("Toda pessoa é capaz de direitos e deveres na ordem civil"), a capacidade de direito ou de gozo é a aptidão intrínseca, universal e incondicional de toda pessoa para titularizar direitos e deveres.',
                wrongReasons: {
                    'ALT_002': 'A aptidão para praticar pessoalmente atos da vida civil corresponde à capacidade de fato (ou de exercício), e não à capacidade de direito.',
                    'ALT_003': 'A atuação dos pais em nome dos menores de 16 anos é o instituto protetivo da representação.',
                    'ALT_004': 'A emancipação antecipa a capacidade de fato/exercício, pois a capacidade de direito já existe desde o nascimento com vida.'
                },
                bizu: 'Capacidade de Direito = Gozo (todos têm, Art. 1º CC). Capacidade de Fato = Exercício pessoal (varia conforme a lei).'
            },
            {
                id: 3,
                level: 'facil',
                subject: 'Início da Personalidade',
                statement: 'Sobre as três teorias doutrinárias acerca da situação jurídica do nascituro (Natalista, Personalidade Condicional e Concepcionista), qual delas sustenta que a personalidade civil somente se inicia com o nascimento com vida, havendo antes disso mera expectativa de direito?',
                options: [{
                        id: 'ALT_001',
                        text: 'Teoria Natalista.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Teoria Concepcionista.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Teoria da Personalidade Condicional.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Teoria da Capacidade Plena Antecipada.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A Teoria Natalista (doutrina clássica/tradicional) afirma que a personalidade civil inicia-se apenas no nascimento com vida, possuindo o nascituro antes desse evento mera expectativa de direito resguardada pela lei.',
                wrongReasons: {
                    'ALT_002': 'A Teoria Concepcionista reconhece a personalidade e os direitos da personalidade desde a concepção.',
                    'ALT_003': 'A Teoria da Personalidade Condicional afirma que a concepção gera uma posição jurídica sob condição suspensiva do nascimento com vida.',
                    'ALT_004': 'Essa nomenclatura não existe entre as três teorias do nascituro estudadas no material.'
                },
                bizu: 'NATALista = NASCEU com vida. CONCEPCIONista = CONCEPÇÃO.'
            },
            {
                id: 4,
                level: 'facil',
                subject: 'Início da Personalidade',
                statement: 'Qual das três teorias sobre o nascituro reconhece que os direitos da personalidade são garantidos imediatamente desde a concepção, sendo atualmente a orientação majoritária na jurisprudência do Superior Tribunal de Justiça (STJ)?',
                options: [{
                        id: 'ALT_001',
                        text: 'Teoria Concepcionista.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Teoria Natalista.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Teoria da Personalidade Condicional.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Teoria da Morte Encefálica Inversa.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a Matriz de Diagnóstico dos materiais de aula, a Teoria Concepcionista fixa o início da personalidade na concepção, garantindo direitos da personalidade imediatamente e sendo adotada de forma majoritária pelo STJ.',
                wrongReasons: {
                    'ALT_002': 'A Teoria Natalista adia o início da personalidade para o nascimento com vida.',
                    'ALT_003': 'A Teoria da Personalidade Condicional é a corrente intermediária que subordina a consolidação dos direitos à condição suspensiva do nascimento com vida.',
                    'ALT_004': 'Não existe "Teoria da Morte Encefálica Inversa" para explicar a condição jurídica do nascituro.'
                },
                bizu: 'STJ adota predominantemente a Teoria Concepcionista (direitos da personalidade desde a concepção).'
            },
            {
                id: 5,
                level: 'facil',
                subject: 'ADPF 54 e Anencefalia',
                statement: 'O que caracteriza clinicamente a anencefalia fetal descrita nos materiais de estudo sobre a ADPF 54?',
                options: [{
                        id: 'ALT_001',
                        text: 'Má-formação congênita letal consistente na ausência parcial ou total do encéfalo e da calota craniana, com inviabilidade absoluta de vida extrauterina.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Atraso transitório no desenvolvimento motor do feto, perfeitamente reversível após cirurgia neonatal.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Parada cardiorrespiratória reversível ocorrida exclusivamente durante o trabalho de parto.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Deficiência intelectual leve que exige tomada de decisão apoiada após a maioridade civil.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Nos termos do slide "O Curto-Circuito Biológico: A Anencefalia", trata-se da ausência parcial ou total do encéfalo e da calota craniana, configurando doença congênita letal com inviabilidade absoluta de vida extrauterina (certeza de morte, sem potencialidade de vida).',
                wrongReasons: {
                    'ALT_002': 'A anencefalia não é atraso transitório nem reversível; é doença congênita letal.',
                    'ALT_003': 'Parada cardiorrespiratória no parto não define a anencefalia.',
                    'ALT_004': 'Não se confunde com deficiência intelectual de pessoa nascida com vida.'
                },
                bizu: 'Anencefalia = ausência parcial ou total do encéfalo e da calota craniana = inviabilidade absoluta de vida extrauterina.'
            },
            {
                id: 6,
                level: 'facil',
                subject: 'ADPF 54 e Anencefalia',
                statement: 'Qual foi o resultado e a tese central fixada pelo Supremo Tribunal Federal (STF) no julgamento da ADPF 54, em 2012?',
                options: [{
                        id: 'ALT_001',
                        text: 'Por 8 votos a 2, declarou a atipicidade da conduta, afastando a configuração de crime de aborto na antecipação terapêutica do parto de feto anencéfalo.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Por unanimidade, criou uma nova excludente de ilicitude no Código Penal condicionada à autorização prévia de um juiz criminal.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Por 6 votos a 4, manteve a criminalização da interrupção da gestação de feto anencéfalo até a 36ª semana.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Por 8 votos a 2, determinou que a gestante é obrigada a levar a gestação até o termo final para doação compulsória de órgãos.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Em 2012, por 8 votos a 2 (Rel. Min. Marco Aurélio), o STF julgou procedente a ADPF 54 para declarar a atipicidade da antecipação terapêutica do parto de feto anencéfalo, afastando a interpretação criminalizante dos arts. 124, 126 e 128 do Código Penal.',
                wrongReasons: {
                    'ALT_002': 'O placar foi 8x2, a tese foi atipicidade (não excludente de ilicitude) e dispensou autorização judicial.',
                    'ALT_003': 'O STF não manteve a criminalização; afastou a incidência penal.',
                    'ALT_004': 'Não existe obrigação de manter a gestação nem doação compulsória; a escolha pertence à gestante.'
                },
                bizu: 'ADPF 54 (2012): Placar 8x2 • Relator Min. Marco Aurélio • Tese: ATIPICIDADE da conduta.'
            },
            {
                id: 7,
                level: 'facil',
                subject: 'ADPF 54 e Anencefalia',
                statement: 'De acordo com o entendimento firmado pelo STF na ADPF 54, o que é exigido para que a gestante realize a antecipação terapêutica do parto em caso de anencefalia fetal?',
                options: [{
                        id: 'ALT_001',
                        text: 'Laudo médico comprovando de forma inequívoca a anomalia e a escolha da gestante, dispensando-se autorização judicial prévia.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Alvará judicial expedido por juiz criminal após oitiva obrigatória do Ministério Público e do diretor do hospital.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Comprovação de que a gravidez resultou de crime de estupro, conforme exigido pelo art. 128, II, do Código Penal.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Autorização escrita de dois médicos integrantes da equipe de transplante de órgãos.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A decisão na ADPF 54 assegura à gestante o direito de decidir pela interrupção mediante diagnóstico médico confirmado (laudo médico), dispensando expressamente qualquer alvará ou autorização judicial prévia.',
                wrongReasons: {
                    'ALT_002': 'O STF dispensou expressamente a necessidade de autorização ou alvará judicial prévio.',
                    'ALT_003': 'A hipótese de estupro refere-se ao aborto humanitário (Art. 128, II, CP), não sendo requisito para a antecipação terapêutica na anencefalia.',
                    'ALT_004': 'A exigência de dois médicos alheios à equipe de transplante aplica-se ao diagnóstico de morte encefálica (Lei 9.434/97), não à ADPF 54.'
                },
                bizu: 'ADPF 54: Basta diagnóstico/laudo médico + vontade da gestante. NÃO precisa de autorização judicial!'
            },
            {
                id: 8,
                level: 'facil',
                subject: 'Fim da Personalidade e Morte Encefálica',
                statement: 'Segundo o artigo 6º do Código Civil de 2002, como termina a existência da pessoa natural?',
                options: [{
                        id: 'ALT_001',
                        text: 'Com a morte.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Com a interdição judicial definitiva.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Com a incapacidade civil relativa.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Com a perda do patrimônio ou declaração de prodigalidade.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O artigo 6º do Código Civil dispõe de forma direta: "A existência da pessoa natural termina com a morte", delegando à ciência e à legislação especial a definição técnica do momento em que a morte ocorre.',
                wrongReasons: {
                    'ALT_002': 'A interdição/curatela não extingue a personalidade nem a existência da pessoa natural.',
                    'ALT_003': 'A incapacidade relativa restringe apenas o exercício pessoal de certos atos, sem encerrar a existência.',
                    'ALT_004': 'A prodigalidade gera incapacidade relativa (Art. 4º, IV), jamais o fim da existência.'
                },
                bizu: 'Art. 6º CC: A existência da pessoa natural termina com a morte.'
            },
            {
                id: 9,
                level: 'facil',
                subject: 'Fim da Personalidade e Morte Encefálica',
                statement: 'De acordo com o artigo 3º da Lei nº 9.434/1997 (Lei de Transplantes) e os slides da aula, qual é o critério legal definitivo que marca a morte real e jurídica no Brasil?',
                options: [{
                        id: 'ALT_001',
                        text: 'A morte encefálica, caracterizada pela perda completa e irreversível das funções encefálicas (córtex e tronco cerebral).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Exclusivamente a parada cardíaca definitiva, mesmo que haja plena atividade elétrica cerebral.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A ausência de batimentos cardíacos aferida por um único médico integrante da equipe de transplante.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A perda transitória de consciência por período superior a 24 horas.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme o Art. 3º da Lei nº 9.434/97, a morte real e legal coincide com a Morte Encefálica (perda completa e irreversível das funções encefálicas), ainda que o coração continue batendo artificialmente por suporte intensivo.',
                wrongReasons: {
                    'ALT_002': 'O material destaca expressamente que a morte civil/legal não é mais a parada cardiorrespiratória, mas a morte encefálica.',
                    'ALT_003': 'A lei exige diagnóstico de morte encefálica por dois médicos alheios às equipes de remoção e transplante.',
                    'ALT_004': 'Perda transitória de consciência não configura morte encefálica irreversível.'
                },
                bizu: 'Morte legal = Morte Encefálica (Art. 3º, Lei 9.434/97). Coração batendo por aparelhos não sustenta personalidade sem cérebro.'
            },
            {
                id: 10,
                level: 'facil',
                subject: 'Fim da Personalidade e Morte Encefálica',
                statement: 'Conforme o artigo 3º da Lei nº 9.434/1997, por quantos médicos e sob qual condição de isenção deve ser constatada e registrada a morte encefálica?',
                options: [{
                        id: 'ALT_001',
                        text: 'Por dois médicos diferentes, que não participem das equipes de remoção ou transplante.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Por um único médico neurologista, obrigatoriamente vinculado à equipe de captação de órgãos.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Por três médicos, sendo dois deles integrantes da equipe cirúrgica de transplante.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Por um médico plantonista e um juiz de direito de plantão.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O Step 1 (Isenção) do protocolo baseado no Art. 3º da Lei nº 9.434/97 exige exame realizado por 2 médicos diferentes, não participantes das equipes de remoção ou transplante, justamente para evitar conflito de interesses.',
                wrongReasons: {
                    'ALT_002': 'Não pode ser apenas um médico, e nenhum dos avaliadores pode integrar a equipe de transplante.',
                    'ALT_003': 'A lei exige dois médicos isentos, proibindo a participação de membros da equipe de remoção/transplante.',
                    'ALT_004': 'Não há exigência de juiz de direito para constatação clínica de morte encefálica.'
                },
                bizu: 'Isenção na Morte Encefálica: 2 médicos diferentes + NENHUM pode ser da equipe de remoção ou transplante.'
            },
            {
                id: 11,
                level: 'facil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'De acordo com a redação vigente do artigo 3º do Código Civil, quem são os absolutamente incapazes de exercer pessoalmente os atos da vida civil?',
                options: [{
                        id: 'ALT_001',
                        text: 'Apenas os menores de 16 (dezesseis) anos.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Os menores de 18 (dezoito) anos e os pródigos.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Os menores de 16 anos e as pessoas com deficiência mental ou intelectual.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Os ébrios habituais, os viciados em tóxico e os menores de 16 anos.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Após o Estatuto da Pessoa com Deficiência (Lei nº 13.146/2015), o Art. 3º do Código Civil restringiu a incapacidade absoluta exclusivamente aos menores de 16 anos.',
                wrongReasons: {
                    'ALT_002': 'Maiores de 16 e menores de 18 anos, bem como os pródigos, são relativamente incapazes (Art. 4º).',
                    'ALT_003': 'A Lei nº 13.146/2015 revogou a incapacidade absoluta das pessoas com deficiência mental ou intelectual.',
                    'ALT_004': 'Ébrios habituais e viciados em tóxico são relativamente incapazes (Art. 4º, II).'
                },
                bizu: 'Art. 3º CC hoje só tem UM inciso: menores de 16 anos!'
            },
            {
                id: 12,
                level: 'facil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Qual é o mecanismo jurídico de proteção aplicável aos absolutamente incapazes (menores de 16 anos) e qual a consequência jurídica caso pratiquem um ato negocial pessoalmente sem esse mecanismo?',
                options: [{
                        id: 'ALT_001',
                        text: 'Representação legal; o ato praticado sem representação é nulo de pleno direito (nulidade absoluta, Art. 166, I, CC).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Assistência legal; o ato praticado sem assistência é meramente anulável (nulidade relativa, Art. 171, I, CC).'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Tomada de decisão apoiada; o ato é plenamente válido e eficaz.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Curatela patrimonial; o ato depende apenas de ratificação verbal posterior.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Para o absolutamente incapaz, aplica-se a Representação (pais ou tutores atuam em seu nome, substituindo sua vontade). A falta de representação gera nulidade absoluta: o ato é NULO (Art. 166, I, CC).',
                wrongReasons: {
                    'ALT_002': 'Assistência e anulabilidade (Art. 171, I) aplicam-se aos relativamente incapazes (Art. 4º), não aos absolutamente incapazes.',
                    'ALT_003': 'A tomada de decisão apoiada é instituto voltado à pessoa com deficiência (Art. 1.783-A CC).',
                    'ALT_004': 'Ato praticado sem representação por absolutamente incapaz é nulo de pleno direito.'
                },
                bizu: 'Absoluto = Representação = NULO (Art. 166, I). Relativo = Assistência = ANULÁVEL (Art. 171, I).'
            },
            {
                id: 13,
                level: 'facil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Assinale a alternativa que apresenta corretamente o rol de pessoas relativamente incapazes previsto no artigo 4º do Código Civil vigente:',
                options: [{
                        id: 'ALT_001',
                        text: 'Maiores de 16 e menores de 18 anos; ébrios habituais e viciados em tóxico; aqueles que, por causa transitória ou permanente, não puderem exprimir vontade; e os pródigos.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Menores de 16 anos; pessoas com deficiência intelectual; e maiores de 70 anos.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Apenas os maiores de 16 e menores de 18 anos que não tenham colado grau em ensino superior.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Os menores de 16 anos e os emancipados por casamento antes dos 18 anos.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O Art. 4º do CC elenca exatamente esses quatro incisos: I) maiores de 16 e menores de 18 anos; II) ébrios habituais e viciados em tóxico; III) aqueles que, por causa transitória ou permanente, não puderem exprimir sua vontade; IV) os pródigos.',
                wrongReasons: {
                    'ALT_002': 'Menores de 16 anos são absolutamente incapazes; pessoas com deficiência têm presunção de capacidade plena; idade avançada por si só não gera incapacidade.',
                    'ALT_003': 'O Art. 4º possui quatro incisos, abrangendo também ébrios habituais, viciados em tóxico, impossibilitados de exprimir vontade e pródigos.',
                    'ALT_004': 'Menores de 16 anos são absolutamente incapazes, e os emancipados pelo casamento possuem capacidade civil plena.'
                },
                bizu: 'Art. 4º CC (Relativamente Incapazes): 16 a 18 anos, ébrios/viciados, impossibilitados de exprimir vontade (transitória ou permanente) e pródigos.'
            },
            {
                id: 14,
                level: 'facil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Qual foi a principal mudança promovida pelo Estatuto da Pessoa com Deficiência (Lei nº 13.146/2015) no regime da capacidade civil brasileira?',
                options: [{
                        id: 'ALT_001',
                        text: 'A pessoa com deficiência deixou de ser considerada absolutamente incapaz, passando a vigorar a presunção de capacidade civil plena.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Todas as pessoas com deficiência passaram a ser classificadas como relativamente incapazes por força de lei.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Extinguiu-se a possibilidade de curatela até mesmo para atos patrimoniais e negociais.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Reduziu-se a maioridade civil para 16 anos para pessoas com deficiência.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme o Art. 6º da Lei nº 13.146/2015 (EPD), a deficiência não afeta a plena capacidade civil da pessoa, estabelecendo-se a presunção de capacidade civil plena e tornando a curatela medida excepcional e restrita a atos patrimoniais/negociais.',
                wrongReasons: {
                    'ALT_002': 'A regra matriz do EPD é a presunção de capacidade civil plena, e não a incapacidade relativa automática.',
                    'ALT_003': 'A curatela não foi extinta; permanece como medida excepcional, proporcional e restrita aos atos patrimoniais e negociais (Arts. 84 e 85).',
                    'ALT_004': 'A maioridade civil continua aos 18 anos completos (Art. 5º, caput, CC).'
                },
                bizu: 'EPD (Lei 13.146/2015): Pessoa com deficiência = Capacidade Civil PLENA (regra). Curatela = exceção patrimonial/negocial.'
            },
            {
                id: 15,
                level: 'facil',
                subject: 'Maioridade e Emancipação',
                statement: 'Nos termos do artigo 5º, caput, do Código Civil, a que idade cessa a menoridade e a pessoa fica habilitada à prática de todos os atos da vida civil?',
                options: [{
                        id: 'ALT_001',
                        text: 'Aos 18 (dezoito) anos completos.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Aos 16 (dezesseis) anos completos.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Aos 21 (vinte e um) anos completos.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Aos 18 (dezoito) anos, desde que possua economia própria.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O Art. 5º, caput, do CC estabelece que "a menoridade cessa aos dezoito anos completos, quando a pessoa fica habilitada à prática de todos os atos da vida civil", sem exigir qualquer outro requisito.',
                wrongReasons: {
                    'ALT_002': 'Aos 16 anos completos cessa apenas a incapacidade absoluta, iniciando-se a incapacidade relativa.',
                    'ALT_003': 'A maioridade civil no CC/2002 é aos 18 anos completos, não aos 21.',
                    'ALT_004': 'Economia própria é requisito para a emancipação legal aos 16 anos (Art. 5º, p.ú., V), não para a maioridade aos 18 anos.'
                },
                bizu: 'Art. 5º, caput, CC: 18 anos completos = maioridade civil = capacidade plena automática.'
            },
            {
                id: 16,
                level: 'facil',
                subject: 'Maioridade e Emancipação',
                statement: 'Sobre a emancipação voluntária concedida pelos pais (Art. 5º, parágrafo único, inciso I, 1ª parte, do CC), assinale a alternativa correta quanto à idade mínima e à forma exigida por lei:',
                options: [{
                        id: 'ALT_001',
                        text: 'Exige que o menor tenha 16 anos completos e seja feita por instrumento público (escritura pública), independentemente de homologação judicial.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Pode ser concedida a partir dos 14 anos mediante documento particular assinado por duas testemunhas.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Exige 16 anos completos, mas depende obrigatoriamente de sentença judicial para produzir efeitos.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Pode ser realizada verbalmente pelos pais perante o oficial de registro civil aos 15 anos.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A emancipação voluntária é concedida pelos pais (ou por um deles na falta do outro), mediante instrumento público (escritura pública), sem necessidade de homologação judicial, desde que o menor tenha 16 anos completos.',
                wrongReasons: {
                    'ALT_002': 'A idade mínima é 16 anos completos e documento particular é nulo, pois a lei exige instrumento público.',
                    'ALT_003': 'Sentença judicial é exigida apenas na emancipação judicial (para menores sob tutela), não na voluntária concedida pelos pais.',
                    'ALT_004': 'Não existe emancipação verbal aos 15 anos; exige-se 16 anos completos e instrumento público.'
                },
                bizu: 'Emancipação Voluntária: Pais + 16 anos completos + Escritura Pública + SEM juiz!'
            },
            {
                id: 17,
                level: 'facil',
                subject: 'Maioridade e Emancipação',
                statement: 'Qual das hipóteses abaixo NÃO constitui causa legal de emancipação prevista no parágrafo único do artigo 5º do Código Civil?',
                options: [{
                        id: 'ALT_001',
                        text: 'Aprovação no vestibular e matrícula em curso de ensino superior.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Casamento válido.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Exercício de emprego público efetivo.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Colação de grau em curso de ensino superior.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O inciso IV do parágrafo único do Art. 5º do CC exige a efetiva "colação de grau em curso de ensino superior". A simples aprovação no vestibular ou matrícula nas aulas não gera emancipação.',
                wrongReasons: {
                    'ALT_002': 'O casamento válido é hipótese de emancipação legal prevista no Art. 5º, p.ú., II, do CC.',
                    'ALT_003': 'O exercício de emprego público efetivo emancipa o menor nos termos do Art. 5º, p.ú., III, do CC.',
                    'ALT_004': 'A colação de grau em curso de ensino superior é hipótese expressa do Art. 5º, p.ú., IV, do CC.'
                },
                bizu: 'Matrícula na faculdade NÃO emancipa; só a COLAÇÃO DE GRAU emancipa (Art. 5º, p.ú., IV).'
            },
            {
                id: 18,
                level: 'facil',
                subject: 'Maioridade e Emancipação',
                statement: 'Qual é a idade núbil mínima prevista no Código Civil brasileiro (Art. 1.517 e Art. 1.520) para o casamento, apto a gerar a emancipação legal do menor?',
                options: [{
                        id: 'ALT_001',
                        text: '16 (dezesseis) anos completos, com autorização dos pais ou representantes legais, sendo vedado o casamento abaixo dessa idade.'
                    },
                    {
                        id: 'ALT_002',
                        text: '14 (quatorze) anos completos, em caso de gravidez comprovada.'
                    },
                    {
                        id: 'ALT_003',
                        text: '15 (quinze) anos completos, mediante autorização judicial.'
                    },
                    {
                        id: 'ALT_004',
                        text: '17 (dezessete) anos completos, dispensando autorização dos pais.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme os materiais de estudo, a idade núbil é de 16 anos completos, exigindo autorização nos termos do Art. 1.517 do CC. Abaixo de 16 anos, o casamento é vedado (Art. 1.520, conforme Lei nº 13.811/2019).',
                wrongReasons: {
                    'ALT_002': 'A Lei nº 13.811/2019 vedou o casamento abaixo dos 16 anos em qualquer hipótese.',
                    'ALT_003': 'Abaixo de 16 anos o casamento é legalmente vedado.',
                    'ALT_004': 'A idade núbil mínima é 16 anos e exige autorização dos pais/representantes.'
                },
                bizu: 'Idade núbil = 16 anos (com autorização dos pais). Abaixo de 16 anos = casamento VEDADO.'
            },
            {
                id: 19,
                level: 'facil',
                subject: 'Maioridade e Emancipação',
                statement: 'Sobre a estabilidade dos efeitos da emancipação regularmente adquirida (Princípio da Irrevogabilidade), o que ocorre se um jovem de 17 anos emancipado pelo casamento vier a se divorciar antes de completar 18 anos?',
                options: [{
                        id: 'ALT_001',
                        text: 'Permanece plenamente capaz, pois a emancipação é definitiva e irrevogável, não se retornando à incapacidade pela cessação posterior da causa.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Retorna automaticamente ao estado de relativamente incapaz até completar 18 anos.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Torna-se absolutamente incapaz, necessitando de representação dos pais.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Fica com a capacidade civil suspensa até que contraia novo matrimônio.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Pelo Princípio da Irrevogabilidade, a emancipação regularmente adquirida é definitiva e subsiste mesmo se o motivo que a originou cessar depois (como divórcio, demissão ou falência do comércio).',
                wrongReasons: {
                    'ALT_002': 'O divórcio não faz o emancipado retornar à incapacidade relativa.',
                    'ALT_003': 'Nunca há retorno à incapacidade absoluta por cessação posterior da causa emancipatória.',
                    'ALT_004': 'Não existe suspensão de capacidade civil por divórcio.'
                },
                bizu: 'Emancipação é IRREVOGÁVEL! Divórcio, demissão ou falência NÃO devolvem a incapacidade.'
            },
            {
                id: 20,
                level: 'facil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Qual é o mecanismo protetivo previsto no artigo 4º do Código Civil para os relativamente incapazes (como os jovens entre 16 e 18 anos incompletos)?',
                options: [{
                        id: 'ALT_001',
                        text: 'Assistência, na qual o assistente atua ao lado do incapaz, integrando sua vontade e assinando em conjunto.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Representação, na qual os pais substituem integralmente a vontade do incapaz, que não assina o ato.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Emancipação automática por presunção legal.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Interdição absoluta com nulidade de pleno direito de qualquer ato.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Para o relativamente incapaz, o instituto protetivo é a Assistência: o incapaz manifesta sua própria vontade, mas atua acompanhado do assistente (que integra a vontade e assina em conjunto).',
                wrongReasons: {
                    'ALT_002': 'A representação (substituição da vontade) aplica-se aos absolutamente incapazes (menores de 16 anos).',
                    'ALT_003': 'Não há emancipação automática aos 16 anos sem uma das causas legais do Art. 5º, parágrafo único.',
                    'ALT_004': 'Atos praticados sem assistência são anuláveis (Art. 171, I), não nulos de pleno direito.'
                },
                bizu: 'Relativo (16 a 18) = ASSISTÊNCIA (atua ao lado, integra vontade). Absoluto (< 16) = REPRESENTAÇÃO (substitui vontade).'
            },

            // ==================== NÍVEL MÉDIO (QUESTÕES 21 A 40) ====================
            {
                id: 21,
                level: 'medio',
                subject: 'Início da Personalidade',
                statement: 'Compare a Teoria da Personalidade Condicional com a Teoria Concepcionista quanto aos direitos do nascituro. Assinale a distinção correta fundamentada nos materiais de estudo:',
                options: [{
                        id: 'ALT_001',
                        text: 'Na Personalidade Condicional, a consolidação dos direitos (especialmente patrimoniais) depende da condição suspensiva do nascimento com vida; na Concepcionista, os direitos da personalidade são garantidos imediatamente desde a concepção.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Na Personalidade Condicional, o nascituro não possui qualquer proteção jurídica até o registro civil; na Concepcionista, ele só adquire direitos após completar 16 anos.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Ambas as teorias negam que o nascituro possa receber herança caso o pai faleça durante a gestação.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Na Teoria Concepcionista, todos os direitos patrimoniais se consolidam definitivamente antes do parto, mesmo se ocorrer natimorto.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a tabela comparativa do material de estudo: a Teoria da Personalidade Condicional subordina a consolidação jurídica (especialmente patrimonial) à condição suspensiva do nascimento com vida; já a Teoria Concepcionista reconhece a personalidade e protege imediatamente os direitos da personalidade desde a concepção, embora certos efeitos patrimoniais ainda dependam do nascimento com vida.',
                wrongReasons: {
                    'ALT_002': 'Ambas reconhecem proteção desde a concepção, e a capacidade civil nada tem a ver com 16 anos para fins de personalidade.',
                    'ALT_003': 'Nos termos dos arts. 1.784 e 1.798 do CC, o filho já concebido na abertura da sucessão pode herdar se nascer com vida.',
                    'ALT_004': 'O material ressalva expressamente que, mesmo na Teoria Concepcionista, "certos efeitos patrimoniais podem depender do nascimento com vida".'
                },
                bizu: 'Condicional = condição suspensiva (nascer com vida). Concepcionista = direitos da personalidade IMEDIATOS na concepção.'
            },
            {
                id: 22,
                level: 'medio',
                subject: 'Início da Personalidade',
                statement: 'Em matéria sucessória, o material de estudo destaca a aplicação combinada do artigo 2º com os artigos 1.784 e 1.798 do Código Civil. O que ocorre quando o autor da herança falece deixando um filho já concebido (nascituro)?',
                options: [{
                        id: 'ALT_001',
                        text: 'O filho já concebido na data da morte do autor da herança tem legitimidade para suceder e poderá herdar se nascer com vida.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O nascituro é excluído da sucessão porque o Art. 1.798 exige que o herdeiro já tenha nascido com vida na data do óbito.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A herança é transferida definitivamente ao nascituro na concepção, independentemente de nascer vivo ou morto.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'O nascituro somente poderá herdar se houver autorização judicial prévia baseada na ADPF 54.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O material principal explica que, na sucessão, o filho já concebido na data da morte do autor da herança pode herdar caso venha a nascer com vida (Arts. 2º, 1.784 e 1.798 do CC).',
                wrongReasons: {
                    'ALT_002': 'O Art. 1.798 legitima a suceder as pessoas nascidas ou já concebidas no momento da abertura da sucessão.',
                    'ALT_003': 'Os efeitos patrimoniais sucessórios dependem do nascimento com vida.',
                    'ALT_004': 'A ADPF 54 trata da antecipação terapêutica do parto de feto anencéfalo, sem relação com direito sucessório.'
                },
                bizu: 'Arts. 1.784 e 1.798 CC: Filho já concebido no óbito do pai herda SE nascer com vida!'
            },
            {
                id: 23,
                level: 'medio',
                subject: 'ADPF 54 e Anencefalia',
                statement: 'Por que o Código Penal de 1940 (Art. 128) gerava um "paradoxo penal" diante dos casos de anencefalia fetal antes do julgamento da ADPF 54 pelo STF?',
                options: [{
                        id: 'ALT_001',
                        text: 'Porque o Art. 128 do CP previa excludentes de ilicitude apenas para o aborto necessário (risco de vida da gestante) e humanitário (estupro), não contemplando a anencefalia diagnosticável pelos avanços do ultrassom.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Porque o Código Penal de 1940 proibia expressamente a realização de exames de ultrassonografia durante o pré-natal.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Porque o Art. 128 do CP já permitia o aborto em qualquer caso de má-formação fetal leve, mas excluía a anencefalia.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Porque a Constituição de 1988 revogou integralmente os crimes contra a vida previstos no Código Penal.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Elaborado em 1940, o Código Penal não previa a tecnologia de ultrassom nem o diagnóstico intrauterino de anencefalia, restringindo o Art. 128 ao aborto necessário (risco à vida da gestante) e ao aborto sentimental/humanitário (estupro).',
                wrongReasons: {
                    'ALT_002': 'O CP de 1940 não proibia exames; apenas não dispunha dessa tecnologia diagnóstica à época de sua redação.',
                    'ALT_003': 'O Art. 128 do CP não previa excludente para má-formação fetal.',
                    'ALT_004': 'A CF/88 não revogou os crimes contra a vida do Código Penal.'
                },
                bizu: 'Art. 128 CP (1940): Só previa risco à vida da gestante (I) e estupro (II). Não previa ultrassom nem anencefalia.'
            },
            {
                id: 24,
                level: 'medio',
                subject: 'ADPF 54 e Anencefalia',
                statement: 'Na ponderação constitucional realizada pelo Ministro Marco Aurélio (Relator da ADPF 54), quais valores e princípios constitucionais prevaleceram sobre a pretensão de tutela absoluta da vida intrauterina do feto anencéfalo?',
                options: [{
                        id: 'ALT_001',
                        text: 'Dignidade da mulher, autonomia da vontade, liberdade sexual e reprodutiva, saúde física e psíquica e o princípio do Estado Laico.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Apenas a economia financeira do Sistema Único de Saúde e a redução de custos hospitalares.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Exclusivamente a conveniência administrativa da direção dos hospitais públicos.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'O direito absoluto do médico de impor suas convicções morais e religiosas à paciente gestante.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Na balança constitucional da ADPF 54, prevaleceram a dignidade da mulher, autonomia da vontade, liberdade sexual e reprodutiva, saúde física e psíquica e o Estado Laico (Art. 19, I, CF), pois não há vida potencial a tutelar, mas certeza de morte.',
                wrongReasons: {
                    'ALT_002': 'A decisão fundamentou-se em direitos fundamentais da mulher e na laicidade estatal, não em argumentos meramente orçamentários.',
                    'ALT_003': 'Não se trata de conveniência administrativa hospitalar, mas de direito fundamental da gestante.',
                    'ALT_004': 'Pelo contrário, o Estado Laico impede que orientações morais ou religiosas privadas sejam impostas à gestante.'
                },
                bizu: 'Balança da ADPF 54: Dignidade da mulher + Autonomia + Saúde + Liberdade reprodutiva + Estado Laico > imposição religiosa.'
            },
            {
                id: 25,
                level: 'medio',
                subject: 'ADPF 54 e Anencefalia',
                statement: 'No tocante aos efeitos jurídicos e processuais do julgamento da ADPF 54, qual distinção técnica importante o material de estudo (TGPD-2) orienta o estudante a observar em provas?',
                options: [{
                        id: 'ALT_001',
                        text: 'Diferenciar o efeito geral e vinculante da ADPF (Art. 10, § 3º, Lei 9.882/99) da providência processual cabível em eventual condenação definitiva anterior, pois o julgamento não desfaz automaticamente cada sentença transitada em julgado.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Afirmar que a ADPF 54 possui efeito meramente consultivo, sem qualquer eficácia vinculante perante juízes e tribunais.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Sustentar que a ADPF 54 só produz efeitos para gestações ocorridas após o ano de 2020.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Defender que a decisão vincula apenas hospitais privados, não alcançando a rede pública.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O material de estudo ressalta expressamente: "Para a prova, diferencie o efeito geral e vinculante da ADPF (art. 10, § 3º, da Lei nº 9.882/1999) da providência processual cabível em eventual condenação definitiva. O julgamento não desfaz automaticamente cada sentença anterior."',
                wrongReasons: {
                    'ALT_002': 'A decisão em ADPF tem eficácia erga omnes e efeito vinculante (Art. 10, § 3º, Lei 9.882/99).',
                    'ALT_003': 'A decisão foi proferida em 2012 e possui eficácia geral e vinculante.',
                    'ALT_004': 'A eficácia erga omnes e vinculante abrange toda a Administração Pública (incluindo hospitais públicos) e o Poder Judiciário.'
                },
                bizu: 'ADPF 54 tem efeito erga omnes e vinculante (Art. 10, § 3º, Lei 9.882/99), mas exige medida processual própria para desconstituir condenação definitiva anterior.'
            },
            {
                id: 26,
                level: 'medio',
                subject: 'Fim da Personalidade e Morte Encefálica',
                statement: 'Segundo a Resolução CFM nº 2.173/2017 apresentada nos slides ("A Engenharia da Constatação"), quais são as etapas obrigatórias para a comprovação da morte encefálica?',
                options: [{
                        id: 'ALT_001',
                        text: 'Isenção (2 médicos alheios à equipe de transplante), exames clínicos de reflexos do tronco encefálico, teste de apneia e exame complementar.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Apenas eletrocardiograma simples realizado por um médico residente e autorização verbal da família.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Teste de apneia isolado, dispensando-se exames clínicos e exames complementares de imagem ou atividade elétrica.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Atestado emitido pela equipe cirúrgica de transplante após o desligamento dos aparelhos de suporte vital.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A Resolução CFM nº 2.173/2017 exige: pré-requisitos clínicos, isenção (2 médicos diferentes alheios às equipes de remoção/transplante), dois exames clínicos de reflexos do tronco encefálico (pupilar, córneo-palpebral, etc.), teste de apneia e exame complementar.',
                wrongReasons: {
                    'ALT_002': 'Eletrocardiograma avalia o coração, não o encéfalo, e exige-se protocolo rigoroso por dois médicos.',
                    'ALT_003': 'O teste de apneia não dispensa os exames clínicos nem o exame complementar.',
                    'ALT_004': 'A equipe de transplante é legalmente impedida de diagnosticar a morte encefálica.'
                },
                bizu: 'Protocolo CFM 2.173/2017: 2 médicos isentos + 2 exames clínicos + Teste de Apneia + Exame Complementar.'
            },
            {
                id: 27,
                level: 'medio',
                subject: 'Fim da Personalidade e Morte Encefálica',
                statement: 'Qual é a finalidade específica do "Exame Complementar" (Step 4) exigido na constatação da morte encefálica pela Resolução CFM nº 2.173/2017?',
                options: [{
                        id: 'ALT_001',
                        text: 'Fornecer prova documental objetiva da ausência de fluxo sanguíneo (perfusão), atividade metabólica ou atividade elétrica no encéfalo.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Comprovar a compatibilidade sanguínea entre o doador e o receptor do órgão.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Substituir a realização dos dois exames clínicos do tronco encefálico.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Verificar exclusivamente se houve parada cardíaca superior a 10 minutos.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O exame complementar constitui a prova documental da ausência de perfusão (fluxo sanguíneo), atividade metabólica ou atividade elétrica encefálica, conforme o método diagnóstico utilizado.',
                wrongReasons: {
                    'ALT_002': 'Compatibilidade sanguínea refere-se ao transplante em si, não ao diagnóstico de morte encefálica.',
                    'ALT_003': 'O exame complementar soma-se aos exames clínicos e ao teste de apneia, jamais os substitui.',
                    'ALT_004': 'O exame complementar avalia o encéfalo (perfusão, metabolismo ou atividade elétrica), não parada cardíaca.'
                },
                bizu: 'Exame complementar (Step 4) = Prova documental da ausência de fluxo sanguíneo, metabolismo ou atividade elétrica cerebral.'
            },
            {
                id: 28,
                level: 'medio',
                subject: 'Fim da Personalidade e Morte Encefálica',
                statement: 'Como os Ministros do STF (como Ayres Britto, Rosa Weber e Celso de Mello) construíram a analogia entre a ADPF 54 (início da vida) e a Lei de Transplantes nº 9.434/97 (fim da vida)?',
                options: [{
                        id: 'ALT_001',
                        text: 'Se o fim da vida humana é marcado pela cessação irreversível da atividade cerebral (morte encefálica), um feto anencéfalo sem massa encefálica que jamais terá atividade cerebral equivale juridicamente a um natimorto cerebral.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Se o coração continua batendo por aparelhos, o paciente com morte encefálica mantém plena capacidade de fato para celebrar contratos.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A Lei de Transplantes autoriza a retirada de órgãos de fetos saudáveis mediante simples requerimento administrativo.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A analogia demonstra que a personalidade civil só começa quando o indivíduo atinge a maturidade neurológica aos 18 anos.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A "Grande Analogia do STF" conecta os dois extremos da existência: se a morte legal ocorre com a falência cerebral irreversível (Lei 9.434/97), o feto anencéfalo, desprovido de encéfalo e de qualquer possibilidade de atividade cerebral, é juridicamente análogo a um natimorto cerebral.',
                wrongReasons: {
                    'ALT_002': 'Sem encéfalo funcional, o paciente em morte encefálica é juridicamente cadáver, mesmo com batimentos mantidos por aparelhos.',
                    'ALT_003': 'A Lei de Transplantes não autoriza retirada de órgãos de fetos saudáveis.',
                    'ALT_004': 'A personalidade civil começa no nascimento com vida (Art. 2º), não aos 18 anos.'
                },
                bizu: 'Ponte STF: Fim da vida = cessação cerebral (Lei 9.434/97). Feto anencéfalo = sem encéfalo = "natimorto cerebral".'
            },
            {
                id: 29,
                level: 'medio',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Um adolescente de 15 anos, sem estar representado por seus pais, assina um contrato de compra e venda de um bem imóvel. Qual é a classificação etária desse adolescente e a sanção jurídica incidente sobre esse negócio?',
                options: [{
                        id: 'ALT_001',
                        text: 'Absolutamente incapaz (Art. 3º CC); o negócio jurídico é NULO de pleno direito (nulidade absoluta, Art. 166, I, CC).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Relativamente incapaz (Art. 4º, I, CC); o negócio jurídico é ANULÁVEL (nulidade relativa, Art. 171, I, CC).'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Plenamente capaz, pois a incapacidade absoluta cessa aos 14 anos completos.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Relativamente incapaz; o negócio é válido desde que o adolescente declare ser maior de idade.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Com 15 anos (menor de 16), o adolescente é absolutamente incapaz (Art. 3º CC), exigindo representação. Sem representação, o negócio é nulo de pleno direito (Art. 166, I, CC).',
                wrongReasons: {
                    'ALT_002': 'A incapacidade relativa começa apenas aos 16 anos completos (entre 16 e 18 incompletos).',
                    'ALT_003': 'A incapacidade absoluta cessa apenas aos 16 anos completos.',
                    'ALT_004': 'A regra do Art. 180 CC (ocultação dolosa da idade) aplica-se ao menor entre 16 e 18 anos (relativamente incapaz), não ao menor de 16 anos.'
                },
                bizu: '15 anos (< 16) = Absolutamente incapaz = Precisa de Representação = Sem ela é NULO (Art. 166, I).'
            },
            {
                id: 30,
                level: 'medio',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Um jovem de 17 anos, não emancipado, celebra um contrato oneroso sem a assistência de seus pais. Qual é a consequência jurídica prevista no Código Civil para esse ato?',
                options: [{
                        id: 'ALT_001',
                        text: 'O negócio jurídico é ANULÁVEL (nulidade relativa, Art. 171, I, CC), pois o jovem é relativamente incapaz (Art. 4º, I, CC).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O negócio jurídico é NULO de pleno direito (nulidade absoluta, Art. 166, I, CC).'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O negócio jurídico é inexistente, não produzindo nenhum efeito nem mesmo antes de sentença.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'O negócio jurídico é plenamente válido, pois a assistência dos pais é facultativa após os 16 anos.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Maiores de 16 e menores de 18 anos são relativamente incapazes (Art. 4º, I, CC) e necessitam de assistência. A prática do ato sem assistência torna o negócio anulável (Art. 171, I, CC).',
                wrongReasons: {
                    'ALT_002': 'A nulidade absoluta (Art. 166, I) ocorre quando o ato é praticado sem representação por absolutamente incapaz (menor de 16 anos).',
                    'ALT_003': 'O ato existe e é anulável, não inexistente.',
                    'ALT_004': 'A assistência é obrigatória para a plena validade dos atos negociais do relativamente incapaz.'
                },
                bizu: '17 anos (16 a 18) = Relativamente incapaz = Precisa de Assistência = Sem ela é ANULÁVEL (Art. 171, I).'
            },
            {
                id: 31,
                level: 'medio',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Embora seja relativamente incapaz (Art. 4º, I, CC), o jovem maior de 16 e menor de 18 anos pode praticar pessoalmente certos atos específicos autorizados por lei, sem assistência. Assinale a alternativa que contém apenas atos autorizados pessoalmente ao maior de 16 anos nos materiais de estudo:',
                options: [{
                        id: 'ALT_001',
                        text: 'Fazer testamento (Art. 1.860, p.ú.), atuar como testemunha (Art. 228, I) e ser mandatário/procurador (Art. 666).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Vender bens imóveis próprios, contrair empréstimo bancário e outorgar escritura pública de emancipação.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Fazer testamento, adotar filhos e renunciar a herança sem assistência.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Casar-se sem autorização dos pais e atuar como juiz de paz.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Os slides e o material de estudo (TGPD-2) apontam expressamente três exceções legais em que o maior de 16 anos pode atuar sozinho: testar (Art. 1.860, parágrafo único), ser testemunha (Art. 228, I) e ser mandatário/procurador (Art. 666).',
                wrongReasons: {
                    'ALT_002': 'Alienar imóveis e contrair empréstimos exigem assistência; o menor não pode emancipar a si mesmo.',
                    'ALT_003': 'Renunciar a herança não está entre os atos pessoais autônomos do menor de 18 anos.',
                    'ALT_004': 'O casamento entre 16 e 18 anos exige autorização dos pais ou representantes legais (Art. 1.517 CC).'
                },
                bizu: 'Atos próprios do maior de 16 anos sem assistência: TESTAR (1.860, p.ú.), TESTEMUNHAR (228, I) e ser PROCURADOR/MANDATÁRIO (666).'
            },
            {
                id: 32,
                level: 'medio',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Nos termos do artigo 180 do Código Civil citado no material de estudo, o que acontece se um menor com 17 anos ocultar dolosamente sua idade ao ser inquirido pela outra parte, ou declarar-se maior no ato de obrigar-se?',
                options: [{
                        id: 'ALT_001',
                        text: 'Ele não poderá invocar a própria idade para se eximir da obrigação assumida.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O contrato será declarado nulo de pleno direito em benefício exclusivo do menor.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O menor será automaticamente emancipado por sanção judicial.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A obrigação será transferida integralmente ao tabelião ou às testemunhas do contrato.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Pelo Art. 180 do Código Civil, o menor entre 16 e 18 anos não pode, para eximir-se de uma obrigação, invocar a sua idade se dolosamente a ocultou quando inquirido pela outra parte, ou se, no ato de obrigar-se, declarou-se maior (proteção à boa-fé).',
                wrongReasons: {
                    'ALT_002': 'A lei impede justamente que o menor se beneficie da própria torpeza para invalidar o negócio.',
                    'ALT_003': 'Não existe emancipação por sanção judicial decorrente de fraude.',
                    'ALT_004': 'Não há transferência de obrigação a testemunhas.'
                },
                bizu: 'Art. 180 CC: Menor (16-18) que mente a idade não pode usar a menoridade como desculpa para fugir da obrigação!'
            },
            {
                id: 33,
                level: 'medio',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Sobre o regime de proteção da pessoa com deficiência instituído pela Lei nº 13.146/2015 (EPD), assinale a alternativa correta acerca da curatela e da Tomada de Decisão Apoiada:',
                options: [{
                        id: 'ALT_001',
                        text: 'A curatela é medida excepcional, proporcional, pelo menor tempo possível e restrita a atos patrimoniais e negociais; na Tomada de Decisão Apoiada, a pessoa escolhe pelo menos dois apoiadores de confiança e mantém a decisão consigo.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A curatela transfere ao curador o poder de decidir sobre o casamento e a saúde da pessoa com deficiência; a Tomada de Decisão Apoiada exige cinco apoiadores nomeados pelo juiz.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A Tomada de Decisão Apoiada substitui a vontade da pessoa com deficiência, tornando-a absolutamente incapaz.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A curatela tornou-se a regra geral obrigatória para qualquer pessoa com deficiência física, sensorial ou intelectual.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme os arts. 84 e 85 do EPD e o Art. 1.783-A do CC: a curatela é excepcional, proporcional, temporária e restrita a atos patrimoniais e negociais. Já a Tomada de Decisão Apoiada permite que a própria pessoa escolha pelo menos dois apoiadores de confiança, preservando sua autonomia decisória.',
                wrongReasons: {
                    'ALT_002': 'A curatela não alcança atos existenciais (casamento/saúde) e a TDA exige pelo menos dois apoiadores escolhidos pela própria pessoa.',
                    'ALT_003': 'Na TDA, a decisão permanece com a própria pessoa com deficiência, que é plenamente capaz.',
                    'ALT_004': 'A regra geral é a capacidade civil plena (Art. 6º EPD), sendo a curatela medida extraordinária.'
                },
                bizu: 'Curatela = Exceção patrimonial/negocial. Tomada de Decisão Apoiada (Art. 1.783-A CC) = Pelo menos 2 apoiadores + decisão fica com a própria pessoa.'
            },
            {
                id: 34,
                level: 'medio',
                subject: 'Maioridade e Emancipação',
                statement: 'Diferencie corretamente a emancipação voluntária da emancipação judicial previstas no artigo 5º, parágrafo único, inciso I, do Código Civil:',
                options: [{
                        id: 'ALT_001',
                        text: 'A voluntária é concedida pelos pais por instrumento público (sem juiz); a judicial é concedida por sentença do juiz, ouvido o tutor, para menores sob tutela; ambas exigem 16 anos completos e registro civil (Art. 9º, II, CC).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A voluntária exige sentença judicial; a judicial é concedida pelo tutor em cartório por escritura pública.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A voluntária pode ocorrer aos 14 anos; a judicial exige 17 anos completos e dispensa registro em cartório.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Ambas exigem homologação do Ministério Público e sentença transitada em julgado para terem validade.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O Art. 5º, parágrafo único, inciso I, distingue: a emancipação voluntária decorre de concessão dos pais mediante instrumento público (independe de juiz); a judicial ocorre por sentença do juiz, ouvido o tutor, quando o menor está sob tutela. Ambas exigem 16 anos completos e registro no cartório civil (Art. 9º, II, CC).',
                wrongReasons: {
                    'ALT_002': 'Os conceitos estão invertidos: pais usam instrumento público (voluntária); tutelado precisa de sentença do juiz (judicial).',
                    'ALT_003': 'Ambas exigem exatamente 16 anos completos e registro público (Art. 9º, II, CC).',
                    'ALT_004': 'A emancipação voluntária pelos pais independe de intervenção ou homologação judicial.'
                },
                bizu: 'Voluntária = Pais + Escritura Pública (sem juiz). Judicial = Tutelado + Sentença do Juiz (ouvido o tutor). Ambas = 16 anos + Registro (Art. 9º, II).'
            },
            {
                id: 35,
                level: 'medio',
                subject: 'Maioridade e Emancipação',
                statement: 'Um jovem de 16 anos completos abre um estabelecimento comercial regular ou mantém relação de emprego que lhe garante sustento independente. De acordo com o artigo 5º, parágrafo único, inciso V, do Código Civil, qual é o efeito jurídico dessa situação?',
                options: [{
                        id: 'ALT_001',
                        text: 'Ocorre a emancipação legal pelo exercício de atividade civil, comercial ou relação de emprego com economia própria, exigindo-se os 16 anos completos.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O jovem permanece relativamente incapaz até que seus pais lavrem escritura pública de emancipação.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Ocorre a emancipação apenas se o jovem atingir faturamento mínimo fixado por juiz.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A emancipação por economia própria dispensa a idade mínima de 16 anos, podendo ocorrer aos 14 anos como aprendiz.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Nos termos do Art. 5º, p.ú., V, do CC, cessa a incapacidade "pelo estabelecimento civil ou comercial, ou pela existência de relação de emprego, desde que, em função deles, o menor com dezesseis anos completos tenha economia própria".',
                wrongReasons: {
                    'ALT_002': 'Trata-se de emancipação legal automática, dispensando escritura pública dos pais.',
                    'ALT_003': 'A lei exige apenas "economia própria" (sustento independente), não valor fixado por juiz.',
                    'ALT_004': 'O inciso V exige expressamente que o menor tenha 16 anos completos.'
                },
                bizu: 'Emancipação por Economia Própria (Art. 5º, p.ú., V): 16 anos completos + estabelecimento civil/comercial OU emprego + economia própria.'
            },
            {
                id: 36,
                level: 'medio',
                subject: 'Maioridade e Emancipação',
                statement: 'Em relação ao exercício de função pública como causa de emancipação legal prevista no artigo 5º, parágrafo único, inciso III, do Código Civil, qual expressão exata é exigida pela lei e destacada no material de estudo?',
                options: [{
                        id: 'ALT_001',
                        text: 'Exercício de emprego público efetivo.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Estágio remunerado em órgão da Administração Pública direta.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Prestação de serviço voluntário em entidade autárquica.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Aprovação em concurso público, mesmo antes da posse e do efetivo exercício.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O material de estudo (TGPD-2) enfatiza: "O inciso III diz exercício de emprego público efetivo. Use a expressão legal." Portanto, estágio ou mera aprovação sem exercício efetivo não emancipam.',
                wrongReasons: {
                    'ALT_002': 'Estágio remunerado não configura exercício de emprego público efetivo.',
                    'ALT_003': 'Serviço voluntário não gera emancipação legal.',
                    'ALT_004': 'A lei exige o "exercício" de emprego público efetivo, não a simples aprovação.'
                },
                bizu: 'Art. 5º, p.ú., III CC: Use a expressão legal exata -> "exercício de emprego público efetivo"!'
            },
            {
                id: 37,
                level: 'medio',
                subject: 'Maioridade e Emancipação',
                statement: 'Embora a emancipação seja regida pelo princípio da irrevogabilidade, existe uma exceção apontada nos slides e no material de estudo em que o indivíduo pode retornar ao estado de incapaz. Qual é essa exceção?',
                options: [{
                        id: 'ALT_001',
                        text: 'Quando houver a invalidação ou anulação do próprio ato gerador da emancipação (como a nulidade do casamento ou vício na escritura pública), observados os efeitos do casamento putativo (Art. 1.561 CC).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Quando o menor emancipado pelo casamento se divorcia amigavelmente após seis meses.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Quando o menor emancipado por economia própria é demitido sem justa causa antes dos 18 anos.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Quando os pais se arrependem da emancipação voluntária e lavram escritura de revogação.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A emancipação é irrevogável pelos pais e subsiste ao divórcio ou demissão. Contudo, se o próprio ato que a originou for invalidado/anulado (ex: nulidade do casamento, ressalvado o casamento putativo do Art. 1.561 CC), o efeito emancipatório desaparece.',
                wrongReasons: {
                    'ALT_002': 'Divórcio dissolve casamento válido, mantendo intacta a emancipação.',
                    'ALT_003': 'Demissão posterior não revoga a emancipação já adquirida.',
                    'ALT_004': 'Os pais não podem revogar unilateralmente a emancipação voluntária concedida.'
                },
                bizu: 'Cessação da causa (divórcio/demissão) = NÃO revoga. Anulação/Nulidade do ato gerador = exceção (ressalvado casamento putativo, Art. 1.561).'
            },
            {
                id: 38,
                level: 'medio',
                subject: 'ADPF 54 e Anencefalia',
                statement: 'Por que a decisão do STF na ADPF 54 afastou o crime de aborto nos casos de anencefalia utilizando a técnica da "atipicidade da conduta", e não a criação de uma nova excludente de ilicitude?',
                options: [{
                        id: 'ALT_001',
                        text: 'Porque o crime de aborto pressupõe a tutela de uma vida humana potencial; na anencefalia, há inviabilidade absoluta de vida extrauterina e certeza de morte, faltando o próprio objeto jurídico tutelado pela norma penal.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Porque o STF tem competência legislativa ordinária para revogar artigos do Código Penal sem necessidade de interpretação conforme a Constituição.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Porque a anencefalia só ocorre após o nascimento, não havendo interrupção de gravidez.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Porque o aborto deixou de ser crime no Brasil em qualquer situação gestacional desde 2012.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme explicado nos slides (Pág. 8) e no material TGPD-2, o crime de aborto tutela a vida em potencial. Como o feto anencéfalo não possui encéfalo nem potencialidade de vida extrauterina, a antecipação terapêutica do parto não se amolda ao tipo penal (atipicidade), mediante interpretação conforme a Constituição.',
                wrongReasons: {
                    'ALT_002': 'O STF não revogou os artigos do CP, mas aplicou interpretação conforme a Constituição para declarar a atipicidade na hipótese de anencefalia.',
                    'ALT_003': 'A anencefalia é diagnosticada durante a gestação.',
                    'ALT_004': 'O aborto continua tipificado no Código Penal para fetos viáveis fora das exceções legais.'
                },
                bizu: 'Aborto tutela vida potencial. Anencéfalo = sem vida potencial = ATIPICIDADE da antecipação terapêutica do parto.'
            },
            {
                id: 39,
                level: 'medio',
                subject: 'Fim da Personalidade e Morte Encefálica',
                statement: 'No material de estudo, há uma observação metodológica diferenciando a ADPF 54 da ADI 3.510, ambas julgadas pelo STF. Qual foi o objeto específico analisado pelo STF na ADI 3.510?',
                options: [{
                        id: 'ALT_001',
                        text: 'A pesquisa com células-tronco obtidas de embriões produzidos por fertilização in vitro (Art. 5º da Lei de Biossegurança).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A obrigatoriedade de autorização judicial para retirada de órgãos de pacientes em morte encefálica.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A redução da maioridade civil de 21 para 18 anos no Código Civil de 2002.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A validade do casamento religioso com efeitos civis de menores de 16 anos.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O material TGPD-2 (Pág. 2) esclarece que, enquanto a ADPF 54 tratou da interrupção de gestação de feto anencéfalo, a ADI 3.510 examinou a pesquisa com células-tronco obtidas de embriões produzidos por fertilização in vitro, nas condições do Art. 5º da Lei de Biossegurança.',
                wrongReasons: {
                    'ALT_002': 'Morte encefálica e transplantes são regidos pela Lei nº 9.434/97 e Resolução CFM 2.173/2017.',
                    'ALT_003': 'A maioridade civil aos 18 anos está no Art. 5º do CC/2002.',
                    'ALT_004': 'Casamento abaixo de 16 anos é vedado pelo Art. 1.520 do CC.'
                },
                bizu: 'ADPF 54 = Gestação de feto anencéfalo. ADI 3.510 = Pesquisa com células-tronco de embriões congelados (FIV / Lei de Biossegurança).'
            },
            {
                id: 40,
                level: 'medio',
                subject: 'Início da Personalidade',
                statement: 'Nos slides "Síntese Suprema: A Identidade Biopsicojurídica" (Pág. 13), qual órgão humano é apontado como a "âncora" ou "centelha da personalidade" para o Direito contemporâneo, conectando a ADPF 54, o Art. 1º do CC e a Lei nº 9.434/97?',
                options: [{
                        id: 'ALT_001',
                        text: 'O cérebro (encéfalo).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O coração.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O sistema respiratório pulmonar.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A medula óssea.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O slide 13 coloca "O CÉREBRO" no centro da síntese biopsicojurídica: no início (ADPF 54 — sem cérebro funcional não há expectativa de vida extrauterina), no exercício (CC Art. 1º — plenitude cognitiva/neurológica como base material da capacidade de fato) e no fim (Lei 9.434 — falência cerebral irreversível = morte legal).',
                wrongReasons: {
                    'ALT_002': 'O slide 11 destaca que "um coração batendo por aparelhos não sustenta a personalidade jurídica".',
                    'ALT_003': 'A respiração pode ser mantida mecanicamente; o critério jurídico é encefálico.',
                    'ALT_004': 'A medula óssea não é o critério jurídico definidor do início e fim da personalidade.'
                },
                bizu: 'Síntese Biopsicojurídica: O CÉREBRO (encéfalo) é o eixo entre ADPF 54 (início), Capacidade (exercício) e Lei 9.434/97 (fim).'
            },

            // ==================== NÍVEL DIFÍCIL (QUESTÕES 41 A 60) ====================
            {
                id: 41,
                level: 'dificil',
                subject: 'Casos Práticos e Jurisprudência',
                statement: 'No Caso Prático 1 ("Mariana, Lucas e o Acidente de Trânsito"), Pedro faleceu em acidente causado por Carlos quando seu filho Lucas estava no 5º mês de gestação. Em contestação, Carlos alegou que, pelo Art. 2º do CC, Lucas não era pessoa nem titular de direitos da personalidade ao tempo do óbito. À luz da Teoria Natalista estrita versus a Teoria Concepcionista e do material de estudo, assinale a análise correta:',
                options: [{
                        id: 'ALT_001',
                        text: 'Pela teoria natalista estrita, Carlos tem razão apenas quanto à premissa de que Lucas ainda não adquirira personalidade civil, mas o Art. 2º resguarda direitos desde a concepção; pela teoria concepcionista, Lucas já titulariza direitos da personalidade e sofre dano moral próprio pela privação da convivência paterna.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Tanto pela teoria natalista quanto pela concepcionista, a contestação de Carlos procede integralmente, pois o nascituro jamais pode pleitear dano moral por evento ocorrido antes do parto.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O dano moral de Lucas confunde-se com o dano moral de sua mãe Mariana, de modo que apenas um deles possui legitimidade para requerer indenização contra Carlos.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Pela teoria concepcionista, Lucas não precisa demonstrar imprudência ou nexo causal de Carlos, bastando comprovar a gestação no 5º mês.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a resolução oficial do Caso 1 (TGPD-2, Pág. 5): na leitura natalista estrita, Carlos acerta na premissa sobre o início da personalidade no nascimento, mas o Art. 2º protege direitos desde a concepção, não excluindo futura reparação ao filho nascido com vida. Na leitura concepcionista, Lucas já titulariza direitos da personalidade e tem pretensão própria pela privação da convivência paterna (dano distinto do de Mariana), fundamentada nos arts. 186 e 927 do CC.',
                wrongReasons: {
                    'ALT_002': 'Pela teoria concepcionista (e jurisprudência do STJ), o nascituro tem direito à indenização por dano moral pela morte do pai.',
                    'ALT_003': 'O material destaca expressamente que "o dano dele é distinto do dano de Mariana pela perda do marido".',
                    'ALT_004': 'A responsabilidade civil extracontratual exige conduta culposa/imprudência, nexo causal e dano (Arts. 186 e 927 CC).'
                },
                bizu: 'Caso Lucas: Dano do nascituro (privação da convivência paterna) é PRÓPRIO e DISTINTO do dano da mãe (perda do marido).'
            },
            {
                id: 42,
                level: 'dificil',
                subject: 'Casos Práticos e Jurisprudência',
                statement: 'Qual precedente específico do Superior Tribunal de Justiça (STJ) é apontado no material de estudo como o mais próximo e aplicável diretamente ao Caso Prático 1 (compensação por dano moral ao filho já concebido quando o pai faleceu em acidente)?',
                options: [{
                        id: 'ALT_001',
                        text: 'REsp 931.556/RS (Terceira Turma do STJ), que reconheceu compensação moral própria ao filho concebido à época da morte do pai e afastou a redução do valor pelo fato de ainda não ter nascido.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'ADPF 54/DF, que determinou o pagamento automático de pensão vitalícia por hospitais públicos em casos de acidentes de trânsito.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'ADI 3.510/DF, que equiparou embriões congelados a herdeiros necessários na sucessão legítima.'
                    },
                    {
                        id: 'ALT_004',
                        text: '46º Exame de Ordem da OAB (Caso Clarice e Maria), que tratou da emancipação por casamento.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O material TGPD-2 (Pág. 5) distingue os dois julgados do STJ: o REsp 1.415.727/SC trata de seguro DPVAT; já o REsp 931.556/RS (Terceira Turma) é o precedente mais próximo ao caso de Mariana e Lucas quanto ao dano moral pela morte do pai durante a gestação.',
                wrongReasons: {
                    'ALT_002': 'A ADPF 54 versa sobre antecipação terapêutica do parto de feto anencéfalo.',
                    'ALT_003': 'A ADI 3.510 trata de pesquisa com células-tronco embrionárias.',
                    'ALT_004': 'O caso Clarice e Maria versa sobre emancipação civil.'
                },
                bizu: 'DPVAT = REsp 1.415.727/SC. Dano moral por morte do pai durante a gestação = REsp 931.556/RS!'
            },
            {
                id: 43,
                level: 'dificil',
                subject: 'Casos Práticos e Jurisprudência',
                statement: 'No Caso Prático 2 ("Fabiana, o Hospital Público Municipal e a ADPF 54"), a direção do hospital recusou a antecipação terapêutica do parto de feto anencéfalo sob três argumentos: (I) falta de previsão no Art. 128 do CP; (II) ausência de alvará judicial; e (III) dever ético e religioso de proteger a vida do feto até o parto natural. Qual resposta jurídica refuta adequadamente os três pontos segundo os materiais?',
                options: [{
                        id: 'ALT_001',
                        text: '(I) A conduta é atípica conforme a ADPF 54, não exigindo encaixe nas excludentes do Art. 128 CP; (II) dispensa-se alvará judicial prévio, bastando diagnóstico médico; e (III) o princípio da laicidade estatal (Art. 19, I, CF) impede o hospital público de impor convicções religiosas sobre a dignidade e autonomia da gestante.'
                    },
                    {
                        id: 'ALT_002',
                        text: '(I) O Art. 128 CP foi revogado pelo STF; (II) o alvará judicial é obrigatório apenas em hospitais municipais; e (III) a objeção religiosa institucional prevalece sobre a escolha da gestante no SUS.'
                    },
                    {
                        id: 'ALT_003',
                        text: '(I) A conduta configura aborto necessário do Art. 128, I, CP; (II) exige-se autorização do Conselho Tutelar; e (III) a laicidade estatal aplica-se somente a clínicas privadas.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'O hospital agiu corretamente nos três pontos, pois a decisão na ADPF 54 possui efeito meramente recomendatório sem força vinculante.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Na resolução oficial do Caso 2: 1) Exigir ordem judicial contraria a ADPF 54; 2) A interrupção de gestação de feto anencéfalo é atípica (STF afastou criminalização dos arts. 124, 126 e 128 CP); 3) Prevalecem dignidade, autonomia, liberdade reprodutiva e saúde da gestante, e pela laicidade estatal (Art. 19, I, CF) o hospital público não pode impor objeção religiosa.',
                wrongReasons: {
                    'ALT_002': 'O STF não revogou o Art. 128 CP, não se exige alvará em hospitais municipais e a objeção religiosa institucional não prevalece no serviço público.',
                    'ALT_003': 'Não é aborto necessário (Art. 128, I), mas atipicidade; não exige Conselho Tutelar; e a laicidade obriga especialmente o Estado.',
                    'ALT_004': 'A ADPF 54 tem eficácia erga omnes e vinculante (Art. 10, § 3º, Lei 9.882/99).'
                },
                bizu: 'Caso Fabiana: Atipicidade (ADPF 54) + Sem alvará + Laicidade estatal (Art. 19, I, CF) impede hospital público de impor religião.'
            },
            {
                id: 44,
                level: 'dificil',
                subject: 'Casos Práticos e Jurisprudência',
                statement: 'No Caso Clínico do 46º Exame de Ordem da OAB (slides 10 e 11), Joaquim e Celina são pais de Clarice e Maria (ambas com 17 anos). Clarice casou-se com autorização dos pais; Maria foi aprovada no vestibular e iniciou as aulas de Medicina. Por que as alternativas que afirmavam que Clarice precisava de homologação judicial posterior ou que Maria já era capaz estavam incorretas?',
                options: [{
                        id: 'ALT_001',
                        text: 'Porque a autorização dos pais serve para permitir o casamento, que por si só opera a emancipação legal automática (Art. 5º, p.ú., II); e quanto a Maria, o inciso IV exige colação de grau em curso superior, não bastando matrícula ou início das aulas.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Porque o casamento só emancipa após dois anos de convivência conjugal; e o curso de Medicina exige conclusão da residência médica para emancipar.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Porque ambas precisariam de escritura pública lavrada em cartório para adquirirem capacidade plena após o casamento ou matrícula.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Porque a emancipação sempre exige sentença judicial, tanto no casamento quanto na colação de grau.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme o gabarito comentado do Slide 11: a autorização dos pais habilita o casamento núbil (16 anos), e o ato de casar gera automaticamente a emancipação legal (Art. 5º, p.ú., II), sem nova chancela judicial. Já para Maria, o inciso IV exige a colação de grau (conclusão do curso superior), mantendo-se ela relativamente incapaz.',
                wrongReasons: {
                    'ALT_002': 'O casamento válido emancipa imediatamente na celebração, e o inciso IV exige colação de grau na graduação, não residência médica.',
                    'ALT_003': 'Escritura pública é exigida apenas na emancipação voluntária (inciso I), não no casamento (inciso II).',
                    'ALT_004': 'Sentença judicial é exigida apenas na emancipação judicial de menores sob tutela (inciso I, 2ª parte).'
                },
                bizu: 'Caso OAB: Casamento válido = emancipação legal automática (sem homologação judicial posterior). Matrícula em Medicina = continua relativamente incapaz.'
            },
            {
                id: 45,
                level: 'dificil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'O material de estudo (TGPD-2, Pág. 3) faz uma importante advertência técnica sobre a redação do Art. 3º e do Art. 4º do Código Civil após a Lei nº 13.146/2015 (EPD). Qual expressão antiga dos quadros iniciais deve ser evitada em provas em favor do texto vigente?',
                options: [{
                        id: 'ALT_001',
                        text: 'Evitar as expressões genéricas "ausência total de discernimento" e "discernimento reduzido", utilizando o critério etário objetivo no Art. 3º (menores de 16 anos) e a impossibilidade de exprimir vontade no Art. 4º, III.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Evitar a palavra "nascituro", substituindo-a obrigatoriamente por "embrião congelado".'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Evitar o termo "emancipação", substituindo-o por "interdição parcial".'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Evitar a expressão "morte encefálica", adotando novamente "parada cardiorrespiratória" no Código Civil.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O material TGPD-2 adverte expressamente: "Use o texto vigente em vez das expressões genéricas \'ausência total de discernimento\' e \'discernimento reduzido\' que aparecem no quadro inicial dos slides", pois a Lei 13.146/2015 reformulou os arts. 3º e 4º do CC.',
                wrongReasons: {
                    'ALT_002': 'O termo "nascituro" permanece vigente no Art. 2º do Código Civil.',
                    'ALT_003': 'O instituto da emancipação permanece vigente no Art. 5º, parágrafo único, do CC.',
                    'ALT_004': 'A morte encefálica permanece o critério legal da Lei nº 9.434/97.'
                },
                bizu: 'Cuidado na prova: Não use "ausência de discernimento" ou "discernimento reduzido"! Use o texto atual dos arts. 3º e 4º (pós-Lei 13.146/2015).'
            },
            {
                id: 46,
                level: 'dificil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Analise a situação de um adulto maior de 18 anos que sofre um acidente automobilístico e entra em estado de coma profundo (impossibilitado transitoriamente de exprimir sua vontade). Como o Código Civil vigente (pós-Lei 13.146/2015) classifica sua capacidade civil?',
                options: [{
                        id: 'ALT_001',
                        text: 'Relativamente incapaz, nos termos do artigo 4º, inciso III, do Código Civil ("aqueles que, por causa transitória ou permanente, não puderem exprimir sua vontade").'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Absolutamente incapaz, nos termos do artigo 3º do Código Civil, por estar em coma.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Plenamente capaz para praticar atos pessoais, pois a impossibilidade transitória não gera incapacidade.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Juridicamente morto, nos termos do artigo 6º do Código Civil, ainda que haja atividade encefálica preservada.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Com a reforma promovida pelo EPD, quem não puder exprimir sua vontade por causa transitória (como o coma) ou permanente foi deslocado do Art. 3º para o Art. 4º, inciso III, tornando-se relativamente incapaz.',
                wrongReasons: {
                    'ALT_002': 'Hoje, apenas os menores de 16 anos são absolutamente incapazes (Art. 3º CC).',
                    'ALT_003': 'A impossibilidade transitória de exprimir vontade enquadra-se expressamente no Art. 4º, III, CC.',
                    'ALT_004': 'Coma não é morte encefálica (perda completa e irreversível das funções encefálicas).'
                },
                bizu: 'Coma / impossibilidade transitória ou permanente de exprimir vontade = Relativamente Incapaz (Art. 4º, III, CC)!'
            },
            {
                id: 47,
                level: 'dificil',
                subject: 'Maioridade e Emancipação',
                statement: 'Considere quatro jovens de 15 anos completos: (I) Pedro, cujos pais lavraram escritura pública de emancipação; (II) Ana, que obteve emprego com remuneração suficiente para seu sustento; (III) Lucas, que deseja se casar com autorização judicial; (IV) Sofia, tutelada cujo tutor requereu emancipação ao juiz. À luz do Código Civil, quantos desses jovens podem ser validamente emancipados aos 15 anos?',
                options: [{
                        id: 'ALT_001',
                        text: 'Nenhum deles, pois a emancipação voluntária, a judicial, o casamento e a economia própria exigem estritamente 16 anos completos.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Apenas Pedro, pois a escritura pública dos pais supre o requisito etário.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Apenas Ana e Lucas, desde que haja autorização judicial fundamentada.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Todos os quatro, pois a barreira etária de 16 anos aplica-se apenas à colação de grau.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme o Slide 9 ("A Barreira dos 16 Anos"), a emancipação voluntária, a judicial, o casamento (idade núbil, Art. 1.520) e a economia própria exigem estritamente 16 anos completos. Aos 15 anos, nenhum desses atos emancipa.',
                wrongReasons: {
                    'ALT_002': 'A escritura pública de emancipação voluntária pelos pais exige que o menor tenha 16 anos completos.',
                    'ALT_003': 'Tanto o casamento (Art. 1.520) quanto a economia própria (Art. 5º, p.ú., V) exigem 16 anos completos.',
                    'ALT_004': 'A barreira dos 16 anos aplica-se expressamente às hipóteses voluntária, judicial, casamento e economia própria.'
                },
                bizu: 'Barreira dos 16 anos: Voluntária, Judicial, Casamento e Economia Própria EXIGEM 16 anos completos!'
            },
            {
                id: 48,
                level: 'dificil',
                subject: 'Maioridade e Emancipação',
                statement: 'Um adolescente de 17 anos, filho de pais vivos e no exercício regular do poder familiar, pretende obter a emancipação voluntária. Seus pais elaboram e assinam um "Termo Particular de Emancipação", com firma reconhecida em cartório, e o levam diretamente ao Registro Civil. Qual é a validade desse ato?',
                options: [{
                        id: 'ALT_001',
                        text: 'O ato é nulo, pois a emancipação voluntária concedida pelos pais exige obrigatoriamente instrumento público (escritura pública), não suprido por documento particular.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O ato é plenamente válido, pois o reconhecimento de firma transforma o instrumento particular em escritura pública.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O ato é válido desde que homologado posteriormente pelo Conselho Tutelar.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'O ato é anulável apenas se o menor tiver menos de 17 anos e meio.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme destacado no Slide 9 ("A Forma da Voluntária"), a concessão pelos pais independe de juiz, mas a lei exige forma solene: Instrumento Público (Escritura Pública). Documento particular é nulo.',
                wrongReasons: {
                    'ALT_002': 'Reconhecimento de firma não substitui a escritura pública lavrada em tabelionato de notas.',
                    'ALT_003': 'O Conselho Tutelar não tem competência para homologar emancipação particular.',
                    'ALT_004': 'A exigência de escritura pública aplica-se a qualquer menor entre 16 e 18 anos incompletos.'
                },
                bizu: 'Emancipação Voluntária = Escritura Pública obrigatória! Documento particular é NULO.'
            },
            {
                id: 49,
                level: 'dificil',
                subject: 'Fim da Personalidade e Morte Encefálica',
                statement: 'Um paciente vítima de traumatismo craniano grave encontra-se em UTI com suporte intensivo mantendo batimentos cardíacos e respiração mecânica. Após a realização rigorosa de todas as etapas da Resolução CFM nº 2.173/2017 por dois médicos alheios à equipe de transplante, constata-se a perda completa e irreversível das funções do córtex e do tronco cerebral. Qual é o status jurídico desse paciente?',
                options: [{
                        id: 'ALT_001',
                        text: 'Está juridicamente morto (Morte Encefálica, Art. 3º da Lei nº 9.434/97), encerrando-se sua personalidade civil nos termos do Art. 6º do CC, pois batimentos mantidos por aparelhos não sustentam a personalidade sem encéfalo funcional.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Encontra-se na condição de relativamente incapaz (Art. 4º, III, CC) enquanto o coração continuar batendo.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Permanece vivo para fins sucessórios até que ocorra a parada cardiorrespiratória espontânea.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Passa a ser representado por curador nomeado para gerir seus direitos da personalidade em vida.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O Slide 11 sintetiza com precisão: "Um coração batendo por aparelhos não sustenta a personalidade jurídica. Sem cérebro, o paciente é juridicamente um cadáver." A morte real e legal coincide com a Morte Encefálica (Art. 3º da Lei nº 9.434/97), encerrando a personalidade (Art. 6º CC).',
                wrongReasons: {
                    'ALT_002': 'A incapacidade relativa aplica-se a pessoas vivas impossibilitadas de exprimir vontade, não a quem já teve morte encefálica constatada.',
                    'ALT_003': 'O momento legal da morte (inclusive para abertura da sucessão) é a morte encefálica, não a parada cardíaca.',
                    'ALT_004': 'Não há curatela de pessoa falecida; extinta a personalidade, abre-se a sucessão.'
                },
                bizu: 'Morte Encefálica constatada = Morte legal imediata (Art. 3º, Lei 9.434/97), mesmo com coração batendo por aparelhos!'
            },
            {
                id: 50,
                level: 'dificil',
                subject: 'ADPF 54 e Anencefalia',
                statement: 'No contexto da ADPF 54, por que a recusa de um hospital público municipal em realizar a antecipação terapêutica do parto de feto anencéfalo sob a justificativa de "dever religioso de proteger o feto" viola diretamente a Constituição Federal?',
                options: [{
                        id: 'ALT_001',
                        text: 'Porque o Estado brasileiro é laico (Art. 19, I, CF), sendo vedado à Administração Pública impor dogmas ou orientações morais e religiosas privadas em detrimento da dignidade, saúde e autonomia reprodutiva da gestante.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Porque a liberdade religiosa é proibida no Brasil para médicos e diretores de hospitais.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Porque o STF determinou que a interrupção da gestação de feto anencéfalo é obrigatória para todas as mulheres.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Porque hospitais públicos municipais estão submetidos apenas às leis municipais, nunca ao Código Penal.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme a resolução do Caso 2 (TGPD-2, Pág. 5), pela laicidade estatal (Art. 19, I, da Constituição), a direção do hospital público não pode impor uma orientação religiosa a Fabiana, prevalecendo a dignidade, a autonomia, a liberdade sexual e reprodutiva e a saúde física e psíquica da gestante (a quem também cabe a escolha de prosseguir com a gravidez, se assim desejar).',
                wrongReasons: {
                    'ALT_002': 'A liberdade religiosa individual é garantida, mas o órgão estatal (hospital público) é laico e não pode impor crenças religiosas à paciente.',
                    'ALT_003': 'O STF assegurou o direito de escolha à gestante (inclusive a escolha de prosseguir com a gestação), jamais impondo o procedimento.',
                    'ALT_004': 'A competência para legislar sobre Direito Penal é privativa da União, e a ADPF 54 tem efeito vinculante nacional.'
                },
                bizu: 'Art. 19, I, CF (Laicidade Estatal): O hospital público não pode impor crença religiosa à gestante; a escolha (interromper ou prosseguir) é dela!'
            },
            {
                id: 51,
                level: 'dificil',
                subject: 'Início da Personalidade',
                statement: 'Compare o status jurídico do nascituro (Art. 2º CC) com o do feto anencéfalo (ADPF 54) à luz da síntese apresentada nos slides de aula:',
                options: [{
                        id: 'ALT_001',
                        text: 'O nascituro saudável possui expectativa/potencialidade de vida extrauterina e direitos resguardados desde a concepção; o feto anencéfalo, por ausência de encéfalo, carece de potencialidade de vida extrauterina, equiparando-se juridicamente a um natimorto cerebral.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Ambos possuem exatamente a mesma potencialidade de vida extrauterina, razão pela qual o Art. 2º do CC proíbe a antecipação terapêutica do parto.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O nascituro saudável não possui proteção antes do nascimento, enquanto o feto anencéfalo adquire personalidade plena no 4º mês.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A ADPF 54 revogou a segunda parte do Art. 2º do Código Civil para todos os nascituros.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Os slides confrontam os dois cenários: enquanto o Art. 2º tutela o nascituro dotado de potencialidade de vida extrauterina, na anencefalia não há cérebro funcional nem expectativa de vida extrauterina (certeza de morte), razão pela qual o STF o equiparou analogicamente a um natimorto cerebral.',
                wrongReasons: {
                    'ALT_002': 'Na anencefalia há inviabilidade absoluta de vida extrauterina, diferentemente de um feto com potencialidade de vida.',
                    'ALT_003': 'O nascituro saudável tem seus direitos resguardados desde a concepção (Art. 2º), e o feto anencéfalo não adquire personalidade no 4º mês.',
                    'ALT_004': 'A ADPF 54 não revogou o Art. 2º do Código Civil.'
                },
                bizu: 'Nascituro saudável = vida potencial tutelada (Art. 2º CC). Feto anencéfalo = sem encéfalo = sem vida potencial = "natimorto cerebral" (ADPF 54).'
            },
            {
                id: 52,
                level: 'dificil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Uma criança de 8 anos recebe, por herança de seu avô, a propriedade de um apartamento. Posteriormente, seus pais desejam vender esse imóvel para custear os estudos da criança. Analise a capacidade da criança para herdar e para alienar o imóvel, conforme o material de estudo:',
                options: [{
                        id: 'ALT_001',
                        text: 'A criança possui Capacidade de Direito (Art. 1º CC) para adquirir e titularizar a propriedade do imóvel herdado, mas carece de Capacidade de Fato (Art. 3º CC), dependendo de representação legal para os atos relativos ao bem.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A criança não pode herdar o imóvel porque não possui capacidade de fato nem discernimento neurológico completo.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A criança pode vender o imóvel pessoalmente desde que seja assistida por dois apoiadores na Tomada de Decisão Apoiada.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A criança adquire emancipação automática ao receber herança imobiliária.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O material TGPD-2 (Pág. 3) traz exatamente esse exemplo: "Uma criança pode herdar um imóvel e depender de representação para praticar atos relativos ao bem. A capacidade de direito independe de discernimento ou plenitude neurológica."',
                wrongReasons: {
                    'ALT_002': 'A capacidade de direito pertence a toda pessoa desde o nascimento com vida, permitindo adquirir direitos como a herança.',
                    'ALT_003': 'Menores de 16 anos são representados (não assistidos), e a TDA aplica-se a pessoas com deficiência.',
                    'ALT_004': 'Receber herança não é causa de emancipação legal.'
                },
                bizu: 'Criança herda imóvel = Capacidade de Direito (Art. 1º). Precisa dos pais para gerir/alienar = falta Capacidade de Fato (Art. 3º -> Representação).'
            },
            {
                id: 53,
                level: 'dificil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Compare os efeitos e a natureza da "Curatela" (Arts. 84 e 85 do EPD) com a "Tomada de Decisão Apoiada" (Art. 1.783-A do CC) para uma pessoa maior de idade com deficiência intelectual:',
                options: [{
                        id: 'ALT_001',
                        text: 'A curatela é medida extraordinária, proporcional e restrita aos atos patrimoniais e negociais; já a Tomada de Decisão Apoiada preserva a plena capacidade civil da pessoa, que escolhe ao menos dois apoiadores de confiança para auxiliá-la sem transferir a eles o poder de decisão.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Na Tomada de Decisão Apoiada, os apoiadores substituem a vontade da pessoa com deficiência; na curatela, o curatelado decide sozinho sobre todos os seus bens.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A curatela abrange obrigatoriamente o direito ao voto, ao casamento e à guarda de filhos da pessoa com deficiência.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A Tomada de Decisão Apoiada é imposta compulsoriamente pelo juiz mesmo contra a vontade da pessoa com deficiência.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Conforme o material TGPD-2 (Pág. 3), a curatela após a Lei 13.146/2015 é excepcional, proporcional, temporária e restrita a atos patrimoniais e negociais (Arts. 84 e 85). Já a Tomada de Decisão Apoiada (Art. 1.783-A CC) permite à própria pessoa escolher pelo menos dois apoiadores de sua confiança, mantendo a decisão consigo.',
                wrongReasons: {
                    'ALT_002': 'Na TDA não há substituição da vontade; a decisão continua com a própria pessoa.',
                    'ALT_003': 'A curatela restringe-se aos atos patrimoniais e negociais, não alcançando direitos existenciais.',
                    'ALT_004': 'A TDA é requerimento da própria pessoa com deficiência, que escolhe seus apoiadores.'
                },
                bizu: 'Curatela = Exceção patrimonial/negocial (Arts. 84-85 EPD). TDA (Art. 1.783-A CC) = Iniciativa da própria pessoa + min. 2 apoiadores.'
            },
            {
                id: 54,
                level: 'dificil',
                subject: 'Maioridade e Emancipação',
                statement: 'Analise a seguinte situação: Rafael, com 16 anos completos, foi emancipado voluntariamente por seus pais mediante escritura pública devidamente registrada (Art. 9º, II, CC). Três meses depois, Rafael sofreu um acidente e ficou impossibilitado de exprimir sua vontade em caráter permanente. Qual será sua situação jurídica?',
                options: [{
                        id: 'ALT_001',
                        text: 'A emancipação extinguiu apenas a incapacidade decorrente da menoridade de forma irrevogável, mas Rafael poderá ser submetido a curatela por causa superveniente (Art. 4º, III, CC), sem que isso signifique revogação da emancipação.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A emancipação será automaticamente anulada e Rafael voltará a ser menor absolutamente incapaz representado pelos pais.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Por ser emancipado, Rafael jamais poderá ser submetido a qualquer medida de proteção mesmo sem conseguir exprimir vontade.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Rafael passará a ser regido pela Tomada de Decisão Apoiada automática sem intervenção judicial.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Como define o material TGPD-2 (Pág. 3): "A emancipação extingue antes disso a incapacidade decorrente da menoridade." Ela não imuniza a pessoa contra causas supervenientes de incapacidade relativa previstas nos incisos II a IV do Art. 4º (como a impossibilidade de exprimir vontade).',
                wrongReasons: {
                    'ALT_002': 'A emancipação é irrevogável quanto à cessação da menoridade; ele não volta a ser menor.',
                    'ALT_003': 'A emancipação equipara o menor ao maior de 18 anos, e maiores de 18 anos também estão sujeitos ao Art. 4º, II a IV.',
                    'ALT_004': 'Quem não pode exprimir vontade de forma alguma enquadra-se no Art. 4º, III (curatela), pois a TDA pressupõe que a própria pessoa tome a decisão.'
                },
                bizu: 'Emancipação extingue a incapacidade ETÁRIA (menoridade), equiparando o jovem ao maior de 18 anos!'
            },
            {
                id: 55,
                level: 'dificil',
                subject: 'Maioridade e Emancipação',
                statement: 'Sobre o casamento putativo (Art. 1.561 do Código Civil) mencionado no material de estudo no tópico de emancipação, qual é sua relevância quando um casamento que gerou a emancipação de um menor de 17 anos vem a ser declarado nulo ou anulado?',
                options: [{
                        id: 'ALT_001',
                        text: 'Se o menor contraiu o casamento de boa-fé, o casamento putativo preserva os efeitos civis já produzidos em seu favor (inclusive a emancipação adquirida) até a data da sentença anulatória.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'O casamento putativo impede que qualquer casamento seja anulado antes de os cônjuges completarem 21 anos.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'O casamento putativo torna nulos todos os contratos assinados pelo menor durante a vigência do casamento, mesmo estando ele de boa-fé.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'O casamento putativo aplica-se apenas à emancipação por colação de grau em ensino superior.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O material TGPD-2 (Pág. 4) orienta: "Se o ato que a originou for invalidado, examine os efeitos da invalidação no caso concreto, inclusive eventual casamento putativo (art. 1.561 do CC)." No casamento putativo, a boa-fé protege os efeitos já produzidos para o cônjuge inocente.',
                wrongReasons: {
                    'ALT_002': 'O casamento putativo não impede a anulação, mas resguarda os efeitos produzidos para quem agiu de boa-fé.',
                    'ALT_003': 'O efeito do casamento putativo é exatamente o oposto: proteger a validade dos atos praticados de boa-fé.',
                    'ALT_004': 'Casamento putativo (Art. 1.561 CC) diz respeito exclusivamente ao casamento nulo ou anulável contraído de boa-fé.'
                },
                bizu: 'Invalidação do casamento emancipatório -> examine a boa-fé e o Casamento Putativo (Art. 1.561 CC)!'
            },
            {
                id: 56,
                level: 'dificil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Relacione corretamente as idades e marcos civis conforme o quadro evolutivo apresentado nos slides ("A Linha de Chegada: Maioridade Civil", Pág. 7):',
                options: [{
                        id: 'ALT_001',
                        text: '0 anos (nascimento com vida) = início da personalidade e capacidade de direito; 16 anos = fim da incapacidade absoluta e início da relativa; 18 anos completos = maioridade civil, quando a capacidade de fato coincide integralmente com a capacidade de direito.'
                    },
                    {
                        id: 'ALT_002',
                        text: '0 anos = início da capacidade de fato plena; 16 anos = maioridade civil; 18 anos = capacidade eleitoral obrigatória.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Concepção = maioridade civil; 16 anos = capacidade de direito; 18 anos = fim da incapacidade absoluta.'
                    },
                    {
                        id: 'ALT_004',
                        text: '0 anos = incapacidade relativa; 16 anos = incapacidade absoluta; 18 anos = emancipação legal.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'O diagrama do Slide 7 sintetiza a linha do tempo civil: Nascimento com vida (0 anos) -> início da personalidade; 16 anos -> fim da incapacidade absoluta; 18 anos completos -> maioridade civil, momento em que a Capacidade de Fato passa a coincidir integralmente com a Capacidade de Direito.',
                wrongReasons: {
                    'ALT_002': 'Ao nascer, a pessoa adquire capacidade de direito, não capacidade de fato plena; a maioridade civil ocorre aos 18 anos.',
                    'ALT_003': 'A concepção não gera maioridade civil, e a incapacidade absoluta termina aos 16 anos.',
                    'ALT_004': 'De 0 a 16 incompletos há incapacidade absoluta; de 16 a 18 incompletos há incapacidade relativa; aos 18 ocorre a maioridade (não emancipação).'
                },
                bizu: 'Linha do tempo: 0 (nasceu com vida) -> 16 (fim da absoluta) -> 18 (maioridade: Cap. Fato = Cap. Direito).'
            },
            {
                id: 57,
                level: 'dificil',
                subject: 'Fim da Personalidade e Morte Encefálica',
                statement: 'Sobre o rigor procedimental da Resolução CFM nº 2.173/2017 na constatação da morte encefálica, por que não basta a realização de apenas um exame clínico ou a ausência de um único reflexo para declarar o óbito?',
                options: [{
                        id: 'ALT_001',
                        text: 'Porque a lei exige a perda completa e irreversível de todas as funções encefálicas (córtex e tronco cerebral), comprovada por pré-requisitos clínicos, dois exames clínicos por médicos diferentes e isentos, teste de apneia e exame complementar documental.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Porque o primeiro exame serve para autorizar a doação de órgãos e o segundo serve apenas para emitir a certidão de casamento.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Porque a Resolução CFM nº 2.173/2017 exige que o paciente apresente parada cardíaca antes do primeiro exame clínico.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Porque um dos exames deve ser realizado obrigatoriamente pelo cirurgião que fará o transplante do coração.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A morte encefálica exige segurança absoluta quanto à irreversibilidade e totalidade da perda das funções do córtex e do tronco encefálico, razão pela qual a Resolução CFM nº 2.173/2017 impõe pré-requisitos clínicos, dois exames clínicos por médicos distintos e alheios às equipes de transplante, teste de apneia e exame complementar.',
                wrongReasons: {
                    'ALT_002': 'Ambos os exames clínicos destinam-se à constatação rigorosa da morte encefálica.',
                    'ALT_003': 'A morte encefálica é diagnosticada justamente enquanto há suporte ventilatório/circulatório, antes da parada cardíaca.',
                    'ALT_004': 'É expressamente vedada a participação de qualquer médico integrante das equipes de remoção ou transplante.'
                },
                bizu: 'Segurança na Morte Encefálica: Perda COMPLETA e IRREVERSÍVEL (córtex + tronco) = 2 médicos isentos + 2 exames clínicos + apneia + complementar.'
            },
            {
                id: 58,
                level: 'dificil',
                subject: 'Início da Personalidade',
                statement: 'No quadro "Revisão de Véspera" do material de estudo (TGPD-2, Pág. 5), qual associação direta o professor recomenda ao estudante recuperar imediatamente ao encontrar na prova a pista: "Morte do pai durante a gestação"?',
                options: [{
                        id: 'ALT_001',
                        text: 'REsp 931.556/RS — reconhecimento de compensação por dano moral própria ao filho já concebido à época do óbito.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Art. 180 do CC — proibição de o menor invocar a idade quando a ocultou dolosamente.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Art. 9º, II, do CC — obrigatoriedade de registro público da emancipação voluntária e judicial.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'Resolução CFM nº 2.173/2017 — realização obrigatória de teste de apneia.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Na tabela "Revisão de Véspera" (Pág. 5), a pista "Morte do pai durante a gestação" remete diretamente a: "REsp 931.556/RS. Compensação própria ao filho concebido."',
                wrongReasons: {
                    'ALT_002': 'O Art. 180 CC trata da ocultação dolosa da idade pelo menor entre 16 e 18 anos.',
                    'ALT_003': 'O Art. 9º, II, CC trata do registro civil das emancipações voluntária e judicial.',
                    'ALT_004': 'A Resolução CFM 2.173/2017 versa sobre o protocolo de morte encefálica.'
                },
                bizu: 'Pista: "Morte do pai durante a gestação" -> REsp 931.556/RS (Compensação moral própria ao filho concebido).'
            },
            {
                id: 59,
                level: 'dificil',
                subject: 'Capacidade Civil e Incapacidades',
                statement: 'Considere as seguintes afirmações sobre o regime jurídico dos pródigos e dos ébrios habituais no Código Civil vigente (Art. 4º, II e IV): I. Ambos são classificados como relativamente incapazes; II. A sanção para atos patrimoniais praticados sem a devida assistência é a anulabilidade (Art. 171, I); III. Com o Estatuto da Pessoa com Deficiência (Lei 13.146/15), os pródigos foram excluídos do rol de incapazes. Está correto o que se afirma em:',
                options: [{
                        id: 'ALT_001',
                        text: 'Apenas I e II.'
                    },
                    {
                        id: 'ALT_002',
                        text: 'Apenas I e III.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'Apenas II e III.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'I, II e III.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'Os itens I e II estão corretos: ébrios habituais (Art. 4º, II) e pródigos (Art. 4º, IV) permanecem no rol de relativamente incapazes, sujeitos à assistência e à anulabilidade (Art. 171, I). O item III é falso porque o EPD não excluiu os pródigos do Art. 4º.',
                wrongReasons: {
                    'ALT_002': 'O item III é incorreto, pois os pródigos continuam no inciso IV do Art. 4º do CC.',
                    'ALT_003': 'O item III é incorreto, e o item I está correto.',
                    'ALT_004': 'O item III é incorreto, pois a Lei 13.146/15 manteve os pródigos como relativamente incapazes.'
                },
                bizu: 'Art. 4º CC vigente manteve: 16-18 anos (I), ébrios habituais e viciados em tóxico (II), sem expressão de vontade (III) e pródigos (IV).'
            },
            {
                id: 60,
                level: 'dificil',
                subject: 'ADPF 54 e Anencefalia',
                statement: 'Em síntese integrada dos quatro arquivos estudados, assinale a alternativa que articula corretamente o início, o exercício e o fim da personalidade civil no ordenamento jurídico brasileiro:',
                options: [{
                        id: 'ALT_001',
                        text: 'A personalidade civil inicia-se com o nascimento com vida, protegendo-se os direitos do nascituro desde a concepção (Art. 2º CC), salvo inviabilidade cerebral absoluta como na anencefalia (ADPF 54); o exercício pessoal dos atos depende da capacidade de fato (Arts. 3º a 5º CC); e a existência termina com a morte encefálica (Art. 6º CC e Lei 9.434/97).'
                    },
                    {
                        id: 'ALT_002',
                        text: 'A personalidade civil inicia-se com a emancipação aos 16 anos; o exercício pessoal dos atos prescinde de assistência ou representação; e a existência termina apenas com a parada cardíaca atestada por juiz.'
                    },
                    {
                        id: 'ALT_003',
                        text: 'A personalidade civil inicia-se com o registro em cartório; a pessoa com deficiência é presumida absolutamente incapaz; e a morte encefálica depende de autorização judicial prévia para ser constatada.'
                    },
                    {
                        id: 'ALT_004',
                        text: 'A personalidade civil inicia-se na concepção para fins patrimoniais irrestritos; o casamento abaixo de 16 anos emancipa com alvará judicial; e a ADPF 54 exige autorização do Ministério Público para antecipação terapêutica do parto.'
                    }
                ],
                correctId: 'ALT_001',
                explanation: 'A alternativa reúne com fidelidade absoluta todos os eixos estruturais da disciplina: Art. 2º CC (nascimento com vida + tutela do nascituro desde a concepção), ADPF 54 (atipicidade diante da inviabilidade encefálica), Arts. 3º a 5º CC (capacidade de fato, incapacidades e emancipação) e Art. 6º CC c/c Lei nº 9.434/97 (morte encefálica como termo final da personalidade).',
                wrongReasons: {
                    'ALT_002': 'Personalidade inicia-se no nascimento com vida, incapacidades exigem representação/assistência, e morte é encefálica atestada por médicos.',
                    'ALT_003': 'Registro apenas documenta o nascimento; pessoa com deficiência tem presunção de capacidade plena; morte encefálica não exige autorização judicial.',
                    'ALT_004': 'Casamento abaixo de 16 anos é vedado (Art. 1.520 CC), e a ADPF 54 dispensa autorização judicial ou do MP.'
                },
                bizu: 'Visão Sistêmica: Nascimento com vida (Art. 2º) -> Capacidade/Emancipação (Arts. 3º-5º) -> Morte Encefálica (Art. 6º + Lei 9.434/97).'
            }
        ];

        /* ==========================================================================
           3. CONSTANTES DE CONFIGURAÇÃO E ESTADO GLOBAL PERSISTENTE (LOCALSTORAGE)
           ========================================================================== */
        const STORAGE_KEY = 'jurismaster_direito_civil_v1';
        const QUESTION_TIME_LIMIT = 192; // 03 minutos e 12 segundos = 192 segundos

        let appState = {
            theme: 'light',
            currentView: 'dashboard',
            currentExamLevel: 'facil',
            currentQuestionIndexByLevel: {
                facil: 0,
                medio: 0,
                dificil: 0
            },
            reviewFilter: 'all',
            // Mapa indexado pelo ID da questão (1 a 60)
            // Cada entrada guarda: { shuffledOrder: ['ALT_003', ...], selectedAltId: null, status: 'unanswered'|'correct'|'wrong'|'timeout', timeSpent: 0, timeRemaining: 192, answeredAt: null }
            questionsState: {},
            favorites: [], // Array de IDs das questões favoritadas
            history: [] // Log de ações/respostas/resets
        };

        let activeTimerInterval = null;
        let isResetting = false; // Trava contra cliques duplicados

        /* ==========================================================================
           4. SISTEMA INTELIGENTE DE EMBARALHAMENTO E DISTRIBUIÇÃO EQUILIBRADA
           Regra: Preserva IDs permanentes (ALT_001..ALT_004) e garante 15A, 15B, 15C, 15D
           sem padrões previsíveis (como A,A,A,B,B,B ou A,B,C,D,A,B,C,D).
           ========================================================================== */
        function generateBalancedAnswerPositions(count, previousPosition = null, nextPosition = null) {
            const positions = [];
            let previousGroup = null;

            while (positions.length < count) {
                const groupLength = Math.min(4, count - positions.length);
                const isLastGroup = positions.length + groupLength === count;
                let group;
                let isValid = false;

                while (!isValid) {
                    group = [0, 1, 2, 3];
                    for (let i = group.length - 1; i > 0; i--) {
                        const j = Math.floor(Math.random() * (i + 1));
                        [group[i], group[j]] = [group[j], group[i]];
                    }

                    const avoidsPreviousAnswer = previousPosition === null || group[0] !== previousPosition;
                    const avoidsNextAnswer = !isLastGroup || nextPosition === null ||
                        group[groupLength - 1] !== nextPosition;
                    const avoidsRepeatedCycle = groupLength !== 4 || !previousGroup ||
                        group.some((position, index) => position !== previousGroup[index]);
                    isValid = avoidsPreviousAnswer && avoidsNextAnswer && avoidsRepeatedCycle;
                }

                positions.push(...group.slice(0, groupLength));
                previousPosition = positions[positions.length - 1];
                previousGroup = group;
            }

            return positions;
        }

        function generateBalancedShuffledOrders(targetIds = null) {
            const questions = targetIds === null ?
                QUESTIONS_DB :
                targetIds.map(qId => {
                    const question = QUESTIONS_DB.find(item => item.id === qId);
                    if (!question) {
                        throw new Error(`Questão não encontrada para embaralhamento: ${qId}`);
                    }
                    return question;
                });
            const firstQuestionIndex = QUESTIONS_DB.indexOf(questions[0]);
            const lastQuestionIndex = QUESTIONS_DB.indexOf(questions[questions.length - 1]);
            const previousQuestion = firstQuestionIndex > 0 ? QUESTIONS_DB[firstQuestionIndex - 1] : null;
            const nextQuestion = lastQuestionIndex < QUESTIONS_DB.length - 1 ?
                QUESTIONS_DB[lastQuestionIndex + 1] :
                null;
            const previousState = previousQuestion && appState.questionsState[previousQuestion.id];
            const nextState = nextQuestion && appState.questionsState[nextQuestion.id];
            const previousPosition = previousState ?
                previousState.shuffledOrder.indexOf(previousQuestion.correctId) :
                null;
            const nextPosition = nextState ? nextState.shuffledOrder.indexOf(nextQuestion.correctId) : null;
            const targetPositions = generateBalancedAnswerPositions(
                questions.length,
                previousPosition >= 0 ? previousPosition : null,
                nextPosition >= 0 ? nextPosition : null
            );

            questions.forEach((question, index) => {
                appState.questionsState[question.id] = buildSingleQuestionState(question, targetPositions[index]);
            });
        }

        function buildSingleQuestionState(question, desiredCorrectPos) {
            const wrongIds = question.options
                .filter(o => o.id !== question.correctId)
                .map(o => o.id);

            // Embaralha as 3 alternativas incorretas
            for (let i = wrongIds.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [wrongIds[i], wrongIds[j]] = [wrongIds[j], wrongIds[i]];
            }

            // Insere o ID correto exatamente na posição visual desejada (0=A, 1=B, 2=C, 3=D)
            const order = [...wrongIds];
            order.splice(desiredCorrectPos, 0, question.correctId);

            return {
                shuffledOrder: order, // Ex: ['ALT_003', 'ALT_001', 'ALT_004', 'ALT_002']
                selectedAltId: null,
                status: 'unanswered', // 'unanswered' | 'correct' | 'wrong' | 'timeout'
                timeSpent: 0,
                timeRemaining: QUESTION_TIME_LIMIT,
                answeredAt: null
            };
        }

        /* ==========================================================================
           5. VALIDAÇÃO AUTOMATIZADA DE INTEGRIDADE DO BANCO E GABARITOS (ITEM 13 E 15.7)
           ========================================================================== */
        function runIntegritySelfCheck() {
            const letters = ['A', 'B', 'C', 'D'];
            const letterCounts = {
                A: 0,
                B: 0,
                C: 0,
                D: 0
            };
            const seenStatements = new Set();
            let previousCorrectIndex = null;

            if (QUESTIONS_DB.length !== 60) {
                console.error('Erro de validação: Total de questões diferente de 60.');
                return false;
            }

            for (const q of QUESTIONS_DB) {
                if (seenStatements.has(q.statement)) {
                    console.error('Questão duplicada detectada:', q.id);
                    return false;
                }
                seenStatements.add(q.statement);

                const qState = appState.questionsState[q.id];
                if (!qState || qState.shuffledOrder.length !== 4) return false;

                const uniqueAlts = new Set(qState.shuffledOrder);
                if (uniqueAlts.size !== 4) return false;

                const correctVisualIndex = qState.shuffledOrder.indexOf(q.correctId);
                if (correctVisualIndex === -1) return false;
                if (correctVisualIndex === previousCorrectIndex) {
                    console.error('Respostas corretas consecutivas repetidas:', q.id);
                    return false;
                }

                letterCounts[letters[correctVisualIndex]]++;
                previousCorrectIndex = correctVisualIndex;
            }

            if (Object.values(letterCounts).some(count => count !== QUESTIONS_DB.length / 4)) {
                console.error('Distribuição incorreta das respostas corretas:', letterCounts);
                return false;
            }

            const badge = document.getElementById('distribution-check-badge');
            if (badge) {
                badge.textContent =
                    `Validado (${letterCounts.A}A • ${letterCounts.B}B • ${letterCounts.C}C • ${letterCounts.D}D)`;
            }
            return true;
        }

        /* ==========================================================================
           6. PERSISTÊNCIA (LOCALSTORAGE) E INICIALIZAÇÃO
           ========================================================================== */
        function saveState() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
            } catch (e) {
                console.warn('Não foi possível salvar no LocalStorage:', e);
            }
        }

        function loadState() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    appState = {
                        ...appState,
                        ...parsed,
                        currentQuestionIndexByLevel: {
                            facil: 0,
                            medio: 0,
                            dificil: 0,
                            ...(parsed.currentQuestionIndexByLevel || {})
                        }
                    };
                }
            } catch (e) {
                console.warn('Erro ao ler LocalStorage, iniciando estado limpo:', e);
            }

            // Garante que todas as 60 questões possuam estado e ordem embaralhada válida
            const hasAllQuestions = Boolean(appState.questionsState) && QUESTIONS_DB.every(q =>
                appState.questionsState[q.id] &&
                Array.isArray(appState.questionsState[q.id].shuffledOrder) &&
                appState.questionsState[q.id].shuffledOrder.length === 4
            );
            const correctPositions = hasAllQuestions ?
                QUESTIONS_DB.map(q => appState.questionsState[q.id].shuffledOrder.indexOf(q.correctId)) :
                [];
            const hasRepeatedCorrectPosition = correctPositions.some((position, index) =>
                position < 0 || (index > 0 && position === correctPositions[index - 1])
            );

            if (!hasAllQuestions || hasRepeatedCorrectPosition) {
                const savedQuestionStates = hasAllQuestions ? appState.questionsState : null;
                generateBalancedShuffledOrders(null);
                if (savedQuestionStates) {
                    QUESTIONS_DB.forEach(question => {
                        const generatedState = appState.questionsState[question.id];
                        appState.questionsState[question.id] = {
                            ...generatedState,
                            ...savedQuestionStates[question.id],
                            shuffledOrder: generatedState.shuffledOrder
                        };
                    });
                }
                saveState();
            }

            applyTheme(appState.theme);
            runIntegritySelfCheck();
        }

        /* ==========================================================================
           7. TEMA (CLARO / ESCURO) E NAVEGAÇÃO ENTRE TELAS
           ========================================================================== */
        function applyTheme(theme) {
            const html = document.documentElement;
            const label = document.getElementById('theme-label');
            if (theme === 'dark') {
                html.classList.add('dark');
                if (label) label.textContent = 'Alternar Modo Claro';
            } else {
                html.classList.remove('dark');
                if (label) label.textContent = 'Alternar Modo Escuro';
            }
        }

        function toggleTheme() {
            appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
            applyTheme(appState.theme);
            saveState();
        }

        function toggleMobileSidebar() {
            const sidebar = document.getElementById('sidebar');
            const backdrop = document.getElementById('sidebar-backdrop');
            const isClosed = sidebar.classList.contains('-translate-x-full');
            if (isClosed) {
                sidebar.classList.remove('-translate-x-full');
                backdrop.classList.remove('hidden');
            } else {
                sidebar.classList.add('-translate-x-full');
                backdrop.classList.add('hidden');
            }
        }

        function navigateTo(viewName) {
            // Pausa o contador caso o usuário saia da tela de simulado
            if (viewName !== 'simulado') {
                stopQuestionTimer();
            }

            appState.currentView = viewName;
            saveState();

            // Esconde todas as views
            document.querySelectorAll('.view-section').forEach(sec => sec.classList.add('hidden'));

            // Atualiza estilo ativo na sidebar
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('bg-blue-50', 'text-blue-700', 'dark:bg-blue-950/60', 'dark:text-blue-300',
                    'font-bold', 'ring-2', 'ring-white/70', 'ring-blue-300', 'ring-violet-300');
                if (btn.id === 'nav-dashboard' || btn.id === 'nav-estudos') {
                    btn.classList.remove('text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100',
                        'dark:hover:bg-slate-800/70');
                } else {
                    btn.classList.add('text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100',
                        'dark:hover:bg-slate-800/70');
                }
            });

            let activeNavId = `nav-${viewName}`;
            if (viewName === 'simulado') {
                activeNavId = `nav-simulado-${appState.currentExamLevel}`;
            }
            const activeBtn = document.getElementById(activeNavId);
            if (activeBtn) {
                if (activeNavId === 'nav-dashboard' || activeNavId === 'nav-estudos') {
                    const activeRing = activeNavId === 'nav-dashboard' ? 'ring-blue-300' : 'ring-violet-300';
                    activeBtn.classList.add('ring-2', activeRing, 'font-bold');
                } else {
                    activeBtn.classList.remove('text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100',
                        'dark:hover:bg-slate-800/70');
                    activeBtn.classList.add('bg-blue-50', 'text-blue-700', 'dark:bg-blue-950/60',
                        'dark:text-blue-300', 'font-bold');
                }
            }

            // Exibe a view selecionada e renderiza seu conteúdo
            const targetView = document.getElementById(`view-${viewName}`);
            if (targetView) targetView.classList.remove('hidden');

            if (viewName === 'dashboard') renderDashboard();
            if (viewName === 'estudos') renderStudyArea();
            if (viewName === 'simulado') renderExamQuestion();
            if (viewName === 'revisao') renderReviewArea();
            if (viewName === 'estatisticas') renderStatisticsArea();

            // Fecha sidebar mobile se aberta
            const sidebar = document.getElementById('sidebar');
            if (!sidebar.classList.contains('-translate-x-full') && window.innerWidth < 1024) {
                toggleMobileSidebar();
            }
        }

        function openExamLevel(level, specificQuestionId = null) {
            appState.currentExamLevel = level;
            if (specificQuestionId !== null) {
                const levelQuestions = getQuestionsByLevel(level);
                const idx = levelQuestions.findIndex(q => q.id === specificQuestionId);
                if (idx !== -1) {
                    appState.currentQuestionIndexByLevel[level] = idx;
                }
            }
            navigateTo('simulado');
        }

        function getQuestionsByLevel(level) {
            return QUESTIONS_DB.filter(q => q.level === level);
        }

        /* ==========================================================================
           8. RENDERIZAÇÃO DA ÁREA DE ESTUDOS (RESUMOS)
           ========================================================================== */
        function renderStudyArea() {
            const contentContainer = document.getElementById('study-content-container');
            const query = (document.getElementById('study-search').value || '').trim().toLowerCase();
            const modulesToRender = STUDY_MODULES.filter(mod => {
                if (!query) return true;

                const searchableContent = [
                    mod.title,
                    mod.summary,
                    mod.bizu,
                    ...mod.blocks.flatMap(block => [
                        block.heading,
                        block.content || '',
                        ...(block.table ? [...block.table.headers, ...block.table.rows.flat()] : [])
                    ])
                ].join(' ').toLowerCase();

                return searchableContent.includes(query);
            });

            if (modulesToRender.length === 0) {
                contentContainer.innerHTML = `
                    <div class="text-center py-10 text-slate-500 dark:text-slate-400">
                        <p class="font-semibold">Nenhum tópico encontrado para "${query}".</p>
                        <button onclick="document.getElementById('study-search').value=''; renderStudyArea();" class="mt-3 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">Limpar Busca</button>
                    </div>
                `;
                return;
            }

            contentContainer.innerHTML = modulesToRender.map(mod => `
                <article class="space-y-6 pb-8 border-b border-slate-200 dark:border-slate-800 last:border-b-0">
                    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
                        <div>
                            <span class="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">${mod.badge}</span>
                            <h3 class="text-xl sm:text-2xl font-extrabold mt-2 text-slate-900 dark:text-white">${mod.title}</h3>
                            <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">${mod.summary}</p>
                        </div>
                    </div>

                    <div class="space-y-6">
                        ${mod.blocks.map(block => `
                            <div class="space-y-3">
                                <h4 class="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                    <span class="w-1.5 h-5 rounded-full bg-blue-600"></span>
                                    <span>${block.heading}</span>
                                </h4>
                                ${block.content ? `<div class="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">${block.content}</div>` : ''}
                                ${block.table ? `
                                    <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                                        <table class="w-full text-left border-collapse text-xs sm:text-sm">
                                            <thead>
                                                <tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                                                    ${block.table.headers.map(h => `<th class="p-3.5 font-bold border-b border-slate-200 dark:border-slate-700">${h}</th>`).join('')}
                                                </tr>
                                            </thead>
                                            <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                                                ${block.table.rows.map(row => `
                                                    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                                                        ${row.map((cell, idx) => `<td class="p-3.5 align-top ${idx === 0 ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}">${cell}</td>`).join('')}
                                                    </tr>
                                                `).join('')}
                                            </tbody>
                                        </table>
                                    </div>
                                ` : ''}
                            </div>
                        `).join('')}
                    </div>

                    <div class="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
                        <span class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-extrabold shrink-0">REVISÃO RÁPIDA</span>
                        <p class="text-sm font-semibold text-amber-950 dark:text-amber-200">${mod.bizu}</p>
                    </div>
                </article>
            `).join('');
        }

        function filterStudyTopics() {
            renderStudyArea();
        }

        /* ==========================================================================
           9. MOTOR DO SIMULADO, CONTADOR INDIVIDUAL (03:12 = 192s) E CORREÇÃO
           ========================================================================== */
        function formatMMSS(totalSeconds) {
            const safe = Math.max(0, Math.floor(totalSeconds));
            const mins = String(Math.floor(safe / 60)).padStart(2, '0');
            const secs = String(safe % 60).padStart(2, '0');
            return `${mins}:${secs}`;
        }

        function stopQuestionTimer() {
            if (activeTimerInterval) {
                clearInterval(activeTimerInterval);
                activeTimerInterval = null;
            }
        }

        function startQuestionTimer(question) {
            stopQuestionTimer();
            const qState = appState.questionsState[question.id];
            updateTimerUI(qState.timeRemaining);

            // Se a questão já foi respondida/corrigida ou esgotou o tempo, não roda o contador
            if (qState.status !== 'unanswered') {
                return;
            }

            activeTimerInterval = setInterval(() => {
                const currentQState = appState.questionsState[question.id];
                if (!currentQState || currentQState.status !== 'unanswered') {
                    stopQuestionTimer();
                    return;
                }

                currentQState.timeRemaining = Math.max(0, currentQState.timeRemaining - 1);
                currentQState.timeSpent = QUESTION_TIME_LIMIT - currentQState.timeRemaining;
                updateTimerUI(currentQState.timeRemaining);
                saveState();

                if (currentQState.timeRemaining <= 0) {
                    stopQuestionTimer();
                    handleQuestionTimeout(question);
                }
            }, 1000);
        }

        function updateTimerUI(secondsRemaining) {
            const display = document.getElementById('timer-display');
            const box = document.getElementById('timer-box');
            if (!display || !box) return;

            display.textContent = formatMMSS(secondsRemaining);

            if (secondsRemaining <= 30 && secondsRemaining > 0) {
                display.classList.remove('text-amber-400', 'text-rose-400');
                display.classList.add('text-rose-400', 'timer-danger');
            } else if (secondsRemaining === 0) {
                display.classList.remove('timer-danger', 'text-amber-400');
                display.classList.add('text-rose-400');
            } else {
                display.classList.remove('text-rose-400', 'timer-danger');
                display.classList.add('text-amber-400');
            }
        }

        function handleQuestionTimeout(question) {
            const qState = appState.questionsState[question.id];
            if (qState.status !== 'unanswered') return;

            qState.status = 'timeout';
            qState.timeSpent = QUESTION_TIME_LIMIT;
            qState.timeRemaining = 0;
            qState.answeredAt = new Date().toISOString();

            addHistoryEntry(
                `Questão #${String(question.id).padStart(2, '0')} (${getLevelName(question.level)}): Tempo Esgotado (03:12).`,
                'timeout');
            saveState();
            updateGlobalIndicators();
            renderExamQuestion();
        }

        function renderExamQuestion() {
            const level = appState.currentExamLevel;
            const levelQuestions = getQuestionsByLevel(level);
            const currentIdx = appState.currentQuestionIndexByLevel[level] || 0;
            const question = levelQuestions[currentIdx];
            const allQuestions = QUESTIONS_DB;
            const globalCurrentIdx = allQuestions.findIndex(q => q.id === question.id);
            const qState = appState.questionsState[question.id];

            // Cabeçalho de Nível
            const levelBadge = document.getElementById('exam-level-badge');
            const resetBlockLabel = document.getElementById('reset-block-btn-label');
            if (level === 'facil') {
                levelBadge.textContent = 'NÍVEL FÁCIL';
                levelBadge.className =
                    'px-3.5 py-1.5 rounded-xl text-xs font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
                resetBlockLabel.textContent = 'RESETAR BLOCO ATUAL (FÁCIL)';
            } else if (level === 'medio') {
                levelBadge.textContent = 'NÍVEL MÉDIO';
                levelBadge.className =
                    'px-3.5 py-1.5 rounded-xl text-xs font-extrabold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
                resetBlockLabel.textContent = 'RESETAR BLOCO ATUAL (MÉDIO)';
            } else {
                levelBadge.textContent = 'NÍVEL DIFÍCIL';
                levelBadge.className =
                    'px-3.5 py-1.5 rounded-xl text-xs font-extrabold uppercase tracking-wider bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
                resetBlockLabel.textContent = 'RESETAR BLOCO ATUAL (DIFÍCIL)';
            }

            document.getElementById('exam-question-counter').textContent =
                `Questão ${String(globalCurrentIdx + 1).padStart(2, '0')} de ${allQuestions.length}`;
            document.getElementById('exam-subject-label').textContent = `Eixo Temático: ${question.subject}`;
            document.getElementById('q-number-tag').textContent = `QUESTÃO #${String(question.id).padStart(2, '0')}`;
            document.getElementById('q-statement').textContent = question.statement;

            // Botão Favoritar
            const isFav = appState.favorites.includes(question.id);
            const favIcon = document.getElementById('icon-favorite-current');
            if (isFav) {
                favIcon.setAttribute('fill', 'currentColor');
                favIcon.classList.remove('text-slate-400');
                favIcon.classList.add('text-amber-400');
            } else {
                favIcon.setAttribute('fill', 'none');
                favIcon.classList.remove('text-amber-400');
                favIcon.classList.add('text-slate-400');
            }

            // Status Tag
            const statusTag = document.getElementById('q-status-tag');
            if (qState.status === 'correct') {
                statusTag.textContent = '✓ ACERTADA';
                statusTag.className =
                    'px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
            } else if (qState.status === 'wrong') {
                statusTag.textContent = '✕ ERRADA';
                statusTag.className =
                    'px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
            } else if (qState.status === 'timeout') {
                statusTag.textContent = '⏱ TEMPO ESGOTADO';
                statusTag.className =
                    'px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
            } else {
                statusTag.className = 'hidden';
            }

            // Navegação rápida e progresso das 60 questões
            const completedQuestions = allQuestions.filter(q => appState.questionsState[q.id].status !== 'unanswered')
                .length;
            document.getElementById('block-progress-text').textContent =
                `${completedQuestions}/${allQuestions.length} concluídas`;

            const pillsGrid = document.getElementById('question-pills-grid');
            pillsGrid.innerHTML = allQuestions.map((q, idx) => {
                const st = appState.questionsState[q.id].status;
                const isCurrent = q.id === question.id;
                let pillClass =
                    'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-transparent';
                if (st === 'correct') pillClass = 'bg-emerald-500 text-white border-emerald-600';
                if (st === 'wrong') pillClass = 'bg-rose-500 text-white border-rose-600';
                if (st === 'timeout') pillClass = 'bg-amber-500 text-slate-950 border-amber-600';
                if (isCurrent) pillClass +=
                    ' ring-2 ring-blue-600 ring-offset-1 dark:ring-offset-slate-900 font-extrabold';

                return `
                    <button onclick="jumpToQuestionInBlock(${idx})" aria-label="Ir para a questão ${String(q.id).padStart(2, '0')}" title="Questão ${String(q.id).padStart(2, '0')}" class="h-8 rounded-lg text-xs font-semibold border transition flex items-center justify-center ${pillClass}">
                        ${String(q.id).padStart(2, '0')}
                    </button>
                `;
            }).join('');

            // Renderização das 4 Alternativas Embaralhadas (A, B, C, D) usando IDs Permanentes
            const letters = ['A', 'B', 'C', 'D'];
            const optionsContainer = document.getElementById('q-options-container');
            const isLocked = qState.status !== 'unanswered';

            optionsContainer.innerHTML = qState.shuffledOrder.map((altId, visualIdx) => {
                const optionObj = question.options.find(o => o.id === altId);
                const letter = letters[visualIdx];
                const isSelected = qState.selectedAltId === altId;
                const isCorrectAlt = altId === question.correctId;

                let cardClass =
                    'border-slate-200 dark:border-slate-700/80 hover:border-blue-400 dark:hover:border-blue-500 bg-slate-50/50 dark:bg-slate-800/40';
                let badgeClass =
                    'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600';

                if (!isLocked && isSelected) {
                    cardClass = 'border-blue-600 bg-blue-50/80 dark:bg-blue-950/50 ring-1 ring-blue-600';
                    badgeClass = 'bg-blue-600 text-white border-blue-600';
                } else if (isLocked) {
                    if (isCorrectAlt) {
                        cardClass =
                            'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/50 ring-1 ring-emerald-500';
                        badgeClass = 'bg-emerald-600 text-white border-emerald-600';
                    } else if (isSelected && !isCorrectAlt) {
                        cardClass = 'border-rose-500 bg-rose-50/90 dark:bg-rose-950/50 ring-1 ring-rose-500';
                        badgeClass = 'bg-rose-600 text-white border-rose-600';
                    } else {
                        cardClass = 'border-slate-200 dark:border-slate-800 opacity-65';
                    }
                }

                return `
                    <button type="button"
                        ${isLocked ? 'disabled' : `onclick="selectOption('${altId}')"`}
                        data-alt-id="${altId}"
                        class="w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${cardClass} ${isLocked ? 'cursor-default' : 'cursor-pointer'}">
                        <span class="w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-sm shrink-0 ${badgeClass}">
                            ${letter}
                        </span>
                        <span class="text-sm sm:text-base leading-relaxed pt-0.5 text-slate-800 dark:text-slate-100 flex-1">
                            ${optionObj.text}
                        </span>
                        ${isLocked && isCorrectAlt ? '<span class="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-1 rounded-lg shrink-0">CORRETA</span>' : ''}
                        ${isLocked && isSelected && !isCorrectAlt ? '<span class="text-xs font-extrabold text-rose-700 dark:text-rose-300 bg-rose-100 dark:bg-rose-900/60 px-2.5 py-1 rounded-lg shrink-0">SUA ESCOLHA</span>' : ''}
                    </button>
                `;
            }).join('');

            // Área do Botão CONFIRMAR RESPOSTA
            const confirmArea = document.getElementById('confirm-action-area');
            if (!isLocked && qState.selectedAltId) {
                confirmArea.classList.remove('hidden');
            } else {
                confirmArea.classList.add('hidden');
            }

            // Área de Feedback e Explicação (visível apenas após confirmação ou tempo esgotado)
            const feedbackContainer = document.getElementById('feedback-container');
            if (isLocked) {
                feedbackContainer.classList.remove('hidden');
                const correctVisualIdx = qState.shuffledOrder.indexOf(question.correctId);
                const correctLetter = letters[correctVisualIdx];

                const fbIcon = document.getElementById('feedback-icon');
                const fbTitle = document.getElementById('feedback-title');
                const fbSubtitle = document.getElementById('feedback-subtitle');
                const wrongBox = document.getElementById('feedback-wrong-reason-box');

                if (qState.status === 'correct') {
                    feedbackContainer.className =
                        'rounded-2xl p-5 sm:p-6 border border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/30 space-y-4 fade-in';
                    fbIcon.className =
                        'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-emerald-600 text-white';
                    fbIcon.innerHTML =
                        '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>';
                    fbTitle.textContent = 'Resposta Correta!';
                    fbTitle.className = 'text-lg font-extrabold text-emerald-800 dark:text-emerald-300';
                    fbSubtitle.textContent =
                        `Você selecionou a alternativa ${correctLetter} em ${formatMMSS(qState.timeSpent)}.`;
                    fbSubtitle.className = 'text-sm font-medium mt-0.5 text-emerald-700 dark:text-emerald-400';
                    wrongBox.classList.add('hidden');
                } else if (qState.status === 'wrong') {
                    const selectedVisualIdx = qState.shuffledOrder.indexOf(qState.selectedAltId);
                    const selectedLetter = letters[selectedVisualIdx];
                    feedbackContainer.className =
                        'rounded-2xl p-5 sm:p-6 border border-rose-300 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-950/30 space-y-4 fade-in';
                    fbIcon.className =
                        'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-rose-600 text-white';
                    fbIcon.innerHTML =
                        '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>';
                    fbTitle.textContent = 'Resposta Incorreta';
                    fbTitle.className = 'text-lg font-extrabold text-rose-800 dark:text-rose-300';
                    fbSubtitle.textContent =
                        `Você marcou a alternativa ${selectedLetter}, mas o gabarito correto é a alternativa ${correctLetter}.`;
                    fbSubtitle.className = 'text-sm font-medium mt-0.5 text-rose-700 dark:text-rose-400';

                    const specificReason = question.wrongReasons && question.wrongReasons[qState.selectedAltId];
                    if (specificReason) {
                        wrongBox.classList.remove('hidden');
                        document.getElementById('feedback-wrong-reason').textContent = specificReason;
                    } else {
                        wrongBox.classList.add('hidden');
                    }
                } else if (qState.status === 'timeout') {
                    feedbackContainer.className =
                        'rounded-2xl p-5 sm:p-6 border border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/30 space-y-4 fade-in';
                    fbIcon.className =
                        'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-amber-500 text-slate-950';
                    fbIcon.innerHTML =
                        '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';
                    fbTitle.textContent = 'Tempo Esgotado (03:12)';
                    fbTitle.className = 'text-lg font-extrabold text-amber-900 dark:text-amber-300';
                    fbSubtitle.textContent =
                        `O tempo individual desta questão encerrou-se automaticamente. O gabarito correto é a alternativa ${correctLetter}.`;
                    fbSubtitle.className = 'text-sm font-medium mt-0.5 text-amber-800 dark:text-amber-400';
                    wrongBox.classList.add('hidden');
                }

                document.getElementById('feedback-explanation').textContent = question.explanation;
                document.getElementById('feedback-bizu').textContent = question.bizu;
            } else {
                feedbackContainer.classList.add('hidden');
            }

            // Botões Anterior / Próxima
            document.getElementById('btn-prev-q').disabled = currentIdx === 0;
            const nextBtn = document.getElementById('btn-next-q');
            if (currentIdx === levelQuestions.length - 1) {
                nextBtn.innerHTML =
                    `<span>CONCLUIR BLOCO & VER PAINEL</span><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`;
            } else {
                nextBtn.innerHTML =
                    `<span>PRÓXIMA QUESTÃO</span><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`;
            }

            // Inicia ou atualiza o contador regressivo individual desta questão
            startQuestionTimer(question);
        }

        function selectOption(altId) {
            const level = appState.currentExamLevel;
            const levelQuestions = getQuestionsByLevel(level);
            const currentIdx = appState.currentQuestionIndexByLevel[level] || 0;
            const question = levelQuestions[currentIdx];
            const qState = appState.questionsState[question.id];

            // Bloqueia alteração se já foi corrigida ou esgotou o tempo
            if (qState.status !== 'unanswered') return;

            qState.selectedAltId = altId;
            saveState();

            // Atualiza visual sem reiniciar o timer
            const letters = ['A', 'B', 'C', 'D'];
            document.querySelectorAll('#q-options-container button').forEach((btn, idx) => {
                const btnAltId = btn.getAttribute('data-alt-id');
                const badge = btn.querySelector('span:first-child');
                if (btnAltId === altId) {
                    btn.className =
                        'w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 border-blue-600 bg-blue-50/80 dark:bg-blue-950/50 ring-1 ring-blue-600 cursor-pointer';
                    badge.className =
                        'w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-sm shrink-0 bg-blue-600 text-white border-blue-600';
                } else {
                    btn.className =
                        'w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 border-slate-200 dark:border-slate-700/80 hover:border-blue-400 dark:hover:border-blue-500 bg-slate-50/50 dark:bg-slate-800/40 cursor-pointer';
                    badge.className =
                        'w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-sm shrink-0 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600';
                }
            });

            document.getElementById('confirm-action-area').classList.remove('hidden');
        }

        function confirmAnswer() {
            const level = appState.currentExamLevel;
            const levelQuestions = getQuestionsByLevel(level);
            const currentIdx = appState.currentQuestionIndexByLevel[level] || 0;
            const question = levelQuestions[currentIdx];
            const qState = appState.questionsState[question.id];

            if (qState.status !== 'unanswered' || !qState.selectedAltId) return;

            stopQuestionTimer();

            // Correção baseada EXCLUSIVAMENTE no identificador interno permanente (ex: ALT_001)
            const isCorrect = qState.selectedAltId === question.correctId;
            qState.status = isCorrect ? 'correct' : 'wrong';
            qState.timeSpent = Math.max(1, QUESTION_TIME_LIMIT - qState.timeRemaining);
            qState.answeredAt = new Date().toISOString();

            addHistoryEntry(
                `Questão #${String(question.id).padStart(2, '0')} (${getLevelName(question.level)}): ${isCorrect ? 'Acertou' : 'Errou'} em ${formatMMSS(qState.timeSpent)}.`,
                qState.status
            );

            saveState();
            updateGlobalIndicators();
            renderExamQuestion();
        }

        function jumpToQuestionInBlock(index) {
            if (index >= 0 && index < QUESTIONS_DB.length) {
                const question = QUESTIONS_DB[index];
                const levelQuestions = getQuestionsByLevel(question.level);
                appState.currentExamLevel = question.level;
                appState.currentQuestionIndexByLevel[question.level] =
                    levelQuestions.findIndex(q => q.id === question.id);
                navigateTo('simulado');
            }
        }

        function prevQuestion() {
            const level = appState.currentExamLevel;
            const levelQuestions = getQuestionsByLevel(level);
            const currentIdx = appState.currentQuestionIndexByLevel[level] || 0;
            const globalIdx = QUESTIONS_DB.findIndex(q => q.id === levelQuestions[currentIdx].id);
            if (globalIdx > 0) {
                jumpToQuestionInBlock(globalIdx - 1);
            }
        }

        function nextQuestion() {
            const level = appState.currentExamLevel;
            const levelQuestions = getQuestionsByLevel(level);
            const currentIdx = appState.currentQuestionIndexByLevel[level] || 0;
            const globalIdx = QUESTIONS_DB.findIndex(q => q.id === levelQuestions[currentIdx].id);
            if (globalIdx < QUESTIONS_DB.length - 1) {
                jumpToQuestionInBlock(globalIdx + 1);
            } else {
                navigateTo('dashboard');
                showToast('As 60 questões foram revisadas! Confira seu desempenho.');
            }
        }

        function toggleFavoriteCurrent() {
            const level = appState.currentExamLevel;
            const levelQuestions = getQuestionsByLevel(level);
            const currentIdx = appState.currentQuestionIndexByLevel[level] || 0;
            const question = levelQuestions[currentIdx];
            toggleFavoriteById(question.id);
            renderExamQuestion();
        }

        function toggleFavoriteById(questionId) {
            const idx = appState.favorites.indexOf(questionId);
            if (idx === -1) {
                appState.favorites.push(questionId);
                showToast(`Questão #${String(questionId).padStart(2, '0')} adicionada às favoritas.`);
            } else {
                appState.favorites.splice(idx, 1);
                showToast(`Questão #${String(questionId).padStart(2, '0')} removida das favoritas.`);
            }
            saveState();
        }

        /* ==========================================================================
           10. PAINEL DE DESEMPENHO, ESTATÍSTICAS E ÁREA DE REVISÃO
           ========================================================================== */
        function computeMetrics() {
            let answered = 0,
                correct = 0,
                wrong = 0,
                timeout = 0,
                unanswered = 0,
                totalTime = 0;
            const byLevel = {
                facil: {
                    total: 20,
                    answered: 0,
                    correct: 0,
                    wrong: 0,
                    timeout: 0
                },
                medio: {
                    total: 20,
                    answered: 0,
                    correct: 0,
                    wrong: 0,
                    timeout: 0
                },
                dificil: {
                    total: 20,
                    answered: 0,
                    correct: 0,
                    wrong: 0,
                    timeout: 0
                }
            };
            const bySubject = {};

            QUESTIONS_DB.forEach(q => {
                const st = appState.questionsState[q.id];
                if (!bySubject[q.subject]) {
                    bySubject[q.subject] = {
                        total: 0,
                        answered: 0,
                        correct: 0,
                        wrong: 0,
                        timeout: 0
                    };
                }
                bySubject[q.subject].total++;

                if (st.status === 'unanswered') {
                    unanswered++;
                } else {
                    answered++;
                    byLevel[q.level].answered++;
                    bySubject[q.subject].answered++;
                    totalTime += (st.timeSpent || 0);

                    if (st.status === 'correct') {
                        correct++;
                        byLevel[q.level].correct++;
                        bySubject[q.subject].correct++;
                    } else if (st.status === 'wrong') {
                        wrong++;
                        byLevel[q.level].wrong++;
                        bySubject[q.subject].wrong++;
                    } else if (st.status === 'timeout') {
                        timeout++;
                        byLevel[q.level].timeout++;
                        bySubject[q.subject].timeout++;
                    }
                }
            });

            const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
            const avgTime = answered > 0 ? Math.round(totalTime / answered) : 0;

            return {
                answered,
                correct,
                wrong,
                timeout,
                unanswered,
                accuracy,
                avgTime,
                byLevel,
                bySubject
            };
        }

        function updateGlobalIndicators() {
            const m = computeMetrics();

            // Sidebar badges
            document.getElementById('badge-facil').textContent = `${m.byLevel.facil.answered}/20`;
            document.getElementById('badge-medio').textContent = `${m.byLevel.medio.answered}/20`;
            document.getElementById('badge-dificil').textContent = `${m.byLevel.dificil.answered}/20`;

            const overallPct = Math.round((m.answered / 60) * 100);
            document.getElementById('sidebar-progress-pct').textContent = `${overallPct}%`;
            document.getElementById('sidebar-progress-bar').style.width = `${overallPct}%`;
        }

        function renderDashboard() {
            const m = computeMetrics();
            updateGlobalIndicators();

            // KPIs
            document.getElementById('kpi-answered').innerHTML =
                `${m.answered}<span class="text-sm font-normal text-slate-400">/60</span>`;
            document.getElementById('kpi-correct').textContent = m.correct;
            document.getElementById('kpi-wrong').textContent = m.wrong;
            document.getElementById('kpi-timeout').textContent = m.timeout;
            document.getElementById('kpi-accuracy').textContent = `${m.accuracy}%`;
            document.getElementById('kpi-avg-time').textContent = formatMMSS(m.avgTime);

            // Cards dos 3 Blocos
            ['facil', 'medio', 'dificil'].forEach(lvl => {
                const info = m.byLevel[lvl];
                const pctAnswered = Math.round((info.answered / 20) * 100);
                const accLvl = info.answered > 0 ? Math.round((info.correct / info.answered) * 100) : 0;

                document.getElementById(`dash-${lvl}-status`).textContent =
                `${info.answered} de 20 respondidas`;
                document.getElementById(`dash-${lvl}-acc`).textContent = `${accLvl}% acertos`;
                document.getElementById(`dash-${lvl}-bar`).style.width = `${pctAnswered}%`;
            });

            // Desempenho por Assunto
            const subjContainer = document.getElementById('subject-performance-list');
            subjContainer.innerHTML = Object.entries(m.bySubject).map(([subjectName, data]) => {
                const acc = data.answered > 0 ? Math.round((data.correct / data.answered) * 100) : 0;
                let barColor = 'bg-blue-600';
                if (data.answered > 0) {
                    if (acc >= 75) barColor = 'bg-emerald-500';
                    else if (acc >= 50) barColor = 'bg-amber-500';
                    else barColor = 'bg-rose-500';
                }

                return `
                    <div>
                        <div class="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                            <span class="font-semibold text-slate-800 dark:text-slate-200">${subjectName}</span>
                            <span class="text-slate-500 dark:text-slate-400 font-medium">${data.correct}/${data.answered} acertos (${acc}%) • Total: ${data.total}q</span>
                        </div>
                        <div class="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div class="h-full ${barColor} transition-all duration-500" style="width: ${acc}%"></div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function setReviewFilter(filter) {
            appState.reviewFilter = filter;
            saveState();
            renderReviewArea();
        }

        function renderReviewArea() {
            const m = computeMetrics();
            const currentFilter = appState.reviewFilter || 'all';

            // Atualiza botões de filtro
            document.querySelectorAll('.rfilter-btn').forEach(btn => {
                if (btn.getAttribute('data-rfilter') === currentFilter) {
                    btn.className =
                        'rfilter-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white shadow-xs';
                } else {
                    btn.className =
                        'rfilter-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700';
                }
            });

            // Identifica assuntos que precisam de mais atenção (< 60% de acerto dentre os respondidos)
            const weakSubjects = Object.entries(m.bySubject)
                .filter(([_, d]) => d.answered > 0 && (d.correct / d.answered) < 0.6)
                .map(([name, d]) => `${name} (${Math.round((d.correct / d.answered) * 100)}%)`);

            const attentionBox = document.getElementById('attention-subjects-box');
            if (weakSubjects.length > 0) {
                attentionBox.classList.remove('hidden');
                document.getElementById('attention-subjects-text').textContent =
                    `Recomendamos revisar na Área de Estudos os seguintes temas com aproveitamento abaixo de 60%: ${weakSubjects.join(' • ')}.`;
            } else {
                attentionBox.classList.add('hidden');
            }

            // Filtra questões
            const filtered = QUESTIONS_DB.filter(q => {
                const st = appState.questionsState[q.id].status;
                if (currentFilter === 'correct') return st === 'correct';
                if (currentFilter === 'wrong') return st === 'wrong';
                if (currentFilter === 'timeout') return st === 'timeout';
                if (currentFilter === 'unanswered') return st === 'unanswered';
                if (currentFilter === 'favorites') return appState.favorites.includes(q.id);
                return true;
            });

            const container = document.getElementById('review-list-container');
            if (filtered.length === 0) {
                container.innerHTML = `
                    <div class="bg-white dark:bg-slate-900 rounded-2xl p-10 text-center border border-slate-200 dark:border-slate-800 text-slate-500">
                        Nenhuma questão encontrada neste filtro no momento.
                    </div>
                `;
                return;
            }

            const letters = ['A', 'B', 'C', 'D'];
            container.innerHTML = filtered.map(q => {
                const stObj = appState.questionsState[q.id];
                const isFav = appState.favorites.includes(q.id);
                const correctIdx = stObj.shuffledOrder.indexOf(q.correctId);
                const correctLetter = letters[correctIdx];
                const correctOpt = q.options.find(o => o.id === q.correctId);

                let badgeHtml =
                    '<span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">Não Respondida</span>';
                if (stObj.status === 'correct') badgeHtml =
                    '<span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">✓ Acertada</span>';
                if (stObj.status === 'wrong') badgeHtml =
                    '<span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">✕ Errada</span>';
                if (stObj.status === 'timeout') badgeHtml =
                    '<span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">⏱ Tempo Esgotado</span>';

                return `
                    <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 text-xs font-extrabold">#${String(q.id).padStart(2, '0')}</span>
                                <span class="text-xs font-bold uppercase text-slate-500">${getLevelName(q.level)} • ${q.subject}</span>
                                ${badgeHtml}
                            </div>
                            <div class="flex items-center gap-2">
                                <button onclick="toggleFavoriteById(${q.id}); renderReviewArea();" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition ${isFav ? 'text-amber-500 border-amber-300' : 'text-slate-500'}">
                                    ${isFav ? '★ Favorita' : '☆ Favoritar'}
                                </button>
                                <button onclick="redoSingleQuestion(${q.id})" class="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition">
                                    Refazer Questão
                                </button>
                            </div>
                        </div>

                        <p class="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">${q.statement}</p>

                        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs sm:text-sm space-y-2">
                            <p class="text-emerald-700 dark:text-emerald-400 font-bold">Gabarito (${correctLetter}): ${correctOpt.text}</p>
                            <p class="text-slate-700 dark:text-slate-300"><strong>Explicação:</strong> ${q.explanation}</p>
                            <p class="text-amber-800 dark:text-amber-300"><strong>BIZU:</strong> ${q.bizu}</p>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function redoSingleQuestion(questionId) {
            const q = QUESTIONS_DB.find(item => item.id === questionId);
            if (!q) return;

            // Reinicia apenas esta questão mantendo a integridade do gabarito
            const currentPos = appState.questionsState[q.id].shuffledOrder.indexOf(q.correctId);
            const newPos = (currentPos + 1 + Math.floor(Math.random() * 3)) % 4;
            appState.questionsState[q.id] = buildSingleQuestionState(q, newPos);

            addHistoryEntry(`Questão #${String(q.id).padStart(2, '0')} reiniciada individualmente para prática.`,
                'info');
            saveState();
            updateGlobalIndicators();
            openExamLevel(q.level, q.id);
        }

        function renderStatisticsArea() {
            const m = computeMetrics();

            // Aproveitamento por Nível
            const levelsContainer = document.getElementById('stats-levels-container');
            const levelConfigs = [{
                    key: 'facil',
                    label: 'Nível Fácil (Questões 01–20)',
                    color: 'bg-emerald-500'
                },
                {
                    key: 'medio',
                    label: 'Nível Médio (Questões 21–40)',
                    color: 'bg-amber-500'
                },
                {
                    key: 'dificil',
                    label: 'Nível Difícil (Questões 41–60)',
                    color: 'bg-rose-500'
                }
            ];

            levelsContainer.innerHTML = levelConfigs.map(cfg => {
                const d = m.byLevel[cfg.key];
                const acc = d.answered > 0 ? Math.round((d.correct / d.answered) * 100) : 0;
                return `
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm font-bold">
                            <span>${cfg.label}</span>
                            <span>${acc}% (${d.correct}/${d.answered} resp.)</span>
                        </div>
                        <div class="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div class="h-full ${cfg.color} transition-all duration-500" style="width: ${acc}%"></div>
                        </div>
                        <div class="flex gap-4 text-xs text-slate-500 dark:text-slate-400">
                            <span>Acertos: <strong class="text-emerald-600">${d.correct}</strong></span>
                            <span>Erros: <strong class="text-rose-600">${d.wrong}</strong></span>
                            <span>Tempo Esgotado: <strong class="text-amber-600">${d.timeout}</strong></span>
                            <span>Pendentes: <strong>${20 - d.answered}</strong></span>
                        </div>
                    </div>
                `;
            }).join('');

            // Panorama das 60 questões
            const statusContainer = document.getElementById('stats-status-breakdown');
            const rows = [{
                    label: 'Questões Acertadas',
                    count: m.correct,
                    color: 'bg-emerald-500'
                },
                {
                    label: 'Questões Erradas',
                    count: m.wrong,
                    color: 'bg-rose-500'
                },
                {
                    label: 'Tempo Esgotado (03:12)',
                    count: m.timeout,
                    color: 'bg-amber-500'
                },
                {
                    label: 'Não Respondidas',
                    count: m.unanswered,
                    color: 'bg-slate-400'
                }
            ];

            statusContainer.innerHTML = rows.map(r => {
                const pct = Math.round((r.count / 60) * 100);
                return `
                    <div>
                        <div class="flex justify-between text-xs sm:text-sm font-semibold mb-1">
                            <span>${r.label}</span>
                            <span>${r.count} de 60 (${pct}%)</span>
                        </div>
                        <div class="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div class="h-full ${r.color}" style="width: ${pct}%"></div>
                        </div>
                    </div>
                `;
            }).join('');

            // Histórico
            const histContainer = document.getElementById('history-log-container');
            if (!appState.history || appState.history.length === 0) {
                histContainer.innerHTML =
                    `<p class="text-sm text-slate-500">Nenhuma atividade registrada ainda. Inicie um simulado!</p>`;
            } else {
                histContainer.innerHTML = appState.history.slice(0, 30).map(item => `
                    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-xs sm:text-sm border border-slate-200/60 dark:border-slate-700/60">
                        <span class="font-medium text-slate-800 dark:text-slate-200">${item.text}</span>
                        <span class="text-xs text-slate-400 shrink-0 ml-3">${item.time}</span>
                    </div>
                `).join('');
            }
        }

        function addHistoryEntry(text, type = 'info') {
            const now = new Date();
            const timeStr = now.toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit'
            });
            appState.history.unshift({
                text,
                type,
                time: timeStr
            });
            if (appState.history.length > 50) appState.history.pop();
        }

        function getLevelName(level) {
            if (level === 'facil') return 'Fácil';
            if (level === 'medio') return 'Médio';
            return 'Difícil';
        }

        /* ==========================================================================
           11. SISTEMA DE RESET GRANULAR COM CONFIRMAÇÃO OBRIGATÓRIA (ITEM 16)
           - RESETAR BLOCO ATUAL (exclusivo do nível atual)
           - RESETAR TODAS AS QUESTÕES (exclusivo no Painel Principal)
           ========================================================================== */
        function promptResetCurrentBlock() {
            if (isResetting) return;
            const level = appState.currentExamLevel;
            const levelName = getLevelName(level).toUpperCase();

            openConfirmModal({
                title: `Reiniciar Bloco ${levelName}`,
                message: `Tem certeza de que deseja reiniciar este bloco (${levelName})? Todas as respostas e os resultados registrados neste nível serão apagados. Os demais blocos permanecerão intactos.`,
                confirmText: 'CONFIRMAR RESET',
                confirmColorClass: 'bg-amber-600 hover:bg-amber-700',
                iconBgClass: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
                onConfirm: (clearFavorites) => executeResetBlock(level, clearFavorites)
            });
        }

        function executeResetBlock(level, clearFavorites) {
            if (isResetting) return;
            isResetting = true;
            stopQuestionTimer();

            const blockQuestions = getQuestionsByLevel(level);
            const blockIds = blockQuestions.map(q => q.id);

            // Regenera estado limpo e reembaralha apenas as 20 questões deste bloco
            generateBalancedShuffledOrders(blockIds);

            // Volta para a primeira questão do bloco reiniciado
            appState.currentQuestionIndexByLevel[level] = 0;

            if (clearFavorites) {
                appState.favorites = appState.favorites.filter(favId => !blockIds.includes(favId));
            }

            addHistoryEntry(`Bloco ${getLevelName(level)} reiniciado (20 questões zeradas).`, 'reset');
            runIntegritySelfCheck();
            saveState();
            updateGlobalIndicators();

            isResetting = false;
            closeConfirmModal();
            renderExamQuestion();
            showToast(`Bloco ${getLevelName(level)} reiniciado com sucesso!`);
        }

        function promptResetAll() {
            if (isResetting) return;

            openConfirmModal({
                title: 'Reiniciar Todas as 60 Questões',
                message: 'ATENÇÃO! Você está prestes a reiniciar todo o simulado. As respostas e os resultados dos três níveis (Fácil, Médio e Difícil) serão apagados. Os resumos de estudo serão preservados. Essa operação não poderá ser desfeita.',
                confirmText: 'RESETAR TUDO',
                confirmColorClass: 'bg-rose-600 hover:bg-rose-700',
                iconBgClass: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
                onConfirm: (clearFavorites) => executeResetAll(clearFavorites)
            });
        }

        function executeResetAll(clearFavorites) {
            if (isResetting) return;
            isResetting = true;
            stopQuestionTimer();

            // Regenera todas as 60 questões mantendo distribuição equilibrada (15A, 15B, 15C, 15D)
            generateBalancedShuffledOrders(null);

            appState.currentQuestionIndexByLevel = {
                facil: 0,
                medio: 0,
                dificil: 0
            };

            if (clearFavorites) {
                appState.favorites = [];
            }

            addHistoryEntry('Simulado completo (60 questões nos 3 níveis) reiniciado.', 'reset');
            runIntegritySelfCheck();
            saveState();
            updateGlobalIndicators();

            isResetting = false;
            closeConfirmModal();
            renderDashboard();
            showToast('Todas as 60 questões foram reiniciadas com sucesso!');
        }

        function openConfirmModal({
            title,
            message,
            confirmText,
            confirmColorClass,
            iconBgClass,
            onConfirm
        }) {
            const modal = document.getElementById('confirm-modal');
            document.getElementById('modal-title').textContent = title;
            document.getElementById('modal-message').textContent = message;
            document.getElementById('modal-clear-favorites').checked = false;

            const iconWrap = document.getElementById('modal-icon-wrapper');
            iconWrap.className = `w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${iconBgClass}`;
            iconWrap.innerHTML =
                '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>';

            const confirmBtn = document.getElementById('modal-confirm-btn');
            confirmBtn.textContent = confirmText;
            confirmBtn.className =
                `px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm transition ${confirmColorClass}`;

            confirmBtn.onclick = () => {
                confirmBtn.disabled = true;
                const clearFavs = document.getElementById('modal-clear-favorites').checked;
                onConfirm(clearFavs);
                confirmBtn.disabled = false;
            };

            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeConfirmModal() {
            const modal = document.getElementById('confirm-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function showToast(msg) {
            const toast = document.getElementById('toast-notification');
            document.getElementById('toast-text').textContent = msg;
            toast.classList.remove('hidden');
            toast.classList.add('flex');
            setTimeout(() => {
                toast.classList.add('hidden');
                toast.classList.remove('flex');
            }, 3500);
        }

        /* ==========================================================================
           12. INICIALIZAÇÃO NO CARREGAMENTO DA JANELA
           ========================================================================== */
        window.onload = function () {
            loadState();
            updateGlobalIndicators();
            navigateTo(appState.currentView || 'dashboard');
        };
