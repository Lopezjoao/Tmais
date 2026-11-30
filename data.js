const DATA = {
  pops: [
    {id:'PDK', name:'POP PDK', city:'Parauapebas • PA', olt:'OLT Huawei MA5800-X7', status:'operational', online:2847, offline:61, pons:112, availability:'99,98%', updated:'há 2 min', slots:[1,4,6,8,14,16,18]},
    {id:'BS', name:'POP Boa Sorte', city:'Canaã dos Carajás • PA', olt:'OLT FiberHome AN5516', status:'attention', online:1398, offline:37, pons:48, availability:'99,72%', updated:'há 6 min', slots:[2,3,5]}
  ],
  clients: [
    {id:'TM-10482', name:'Mariana Oliveira', login:'mariana.oliveira', cpf:'***.482.***-09', status:'online', pop:'POP PDK', olt:'MA5800-X7', slot:'16', pon:'07', cto:'CTO 16-07-03', ip:'177.12.84.101', last:'Agora'},
    {id:'TM-21904', name:'Carlos Eduardo Lima', login:'carlos.lima', cpf:'***.904.***-48', status:'offline', pop:'POP PDK', olt:'MA5800-X7', slot:'14', pon:'12', cto:'CTO 14-12-01', ip:'177.12.84.145', last:'29 nov, 14:42'},
    {id:'TM-08761', name:'Ana Beatriz Souza', login:'ana.souza', cpf:'***.761.***-16', status:'online', pop:'POP Boa Sorte', olt:'AN5516', slot:'03', pon:'05', cto:'CTO BS-05-02', ip:'177.12.85.32', last:'Agora'},
    {id:'TM-16835', name:'Rafael Mendes', login:'rafael.mendes', cpf:'***.835.***-02', status:'online', pop:'POP PDK', olt:'MA5800-X7', slot:'06', pon:'01', cto:'CTO 06-01-04', ip:'177.12.84.202', last:'há 3 min'},
    {id:'TM-33210', name:'Fernanda Alves', login:'fernanda.alves', cpf:'***.210.***-73', status:'offline', pop:'POP Boa Sorte', olt:'AN5516', slot:'02', pon:'14', cto:'CTO BS-14-01', ip:'177.12.85.90', last:'29 nov, 13:58'},
    {id:'TM-14509', name:'Lucas Henrique Rocha', login:'lucas.rocha', cpf:'***.509.***-31', status:'online', pop:'POP PDK', olt:'MA5800-X7', slot:'01', pon:'15', cto:'CTO 01-15-02', ip:'177.12.84.119', last:'Agora'}
  ],
  incidents: [
    {id:'INC-2026-0482', title:'Degradação óptica na PON 14/12', description:'Elevação de perdas ópticas detectada em múltiplas ONUs.', pop:'POP PDK', olt:'MA5800-X7', target:'Slot 14 • PON 12', affected:24, start:'Hoje, 14:18', forecast:'Hoje, 17:30', owner:'Equipe de Campo', status:'progress', severity:'critical'},
    {id:'INC-2026-0481', title:'Instabilidade regional — Boa Sorte', description:'Oscilação intermitente em clientes concentrados na região norte.', pop:'POP Boa Sorte', olt:'AN5516', target:'PON 03/05', affected:13, start:'Hoje, 13:52', forecast:'Em análise', owner:'NOC TurboMais', status:'progress', severity:'warning'},
    {id:'INC-2026-0479', title:'ONU sem sinal em CTO PDK-04', description:'Alerta coletivo com possível rompimento local de drop.', pop:'POP PDK', olt:'MA5800-X7', target:'Slot 04 • PON 09', affected:8, start:'Hoje, 11:05', forecast:'Hoje, 16:00', owner:'Equipe de Campo', status:'open', severity:'warning'},
    {id:'INC-2026-0472', title:'Manutenção programada de backbone', description:'Janela de manutenção preventiva no enlace de transporte.', pop:'POP Boa Sorte', olt:'AN5516', target:'Backbone', affected:0, start:'30 nov, 01:00', forecast:'30 nov, 04:00', owner:'Engenharia', status:'scheduled', severity:'neutral'},
    {id:'INC-2026-0468', title:'Falha de comunicação OLT', description:'Sessão de gerência restabelecida automaticamente.', pop:'POP PDK', olt:'MA5800-X7', target:'Gerência', affected:0, start:'28 nov, 09:30', forecast:'Normalizado', owner:'NOC TurboMais', status:'resolved', severity:'success'}
  ],
  ponsOffline:[['14/12',24],['03/05',13],['04/09',8],['16/07',6],['01/15',4]]
};
