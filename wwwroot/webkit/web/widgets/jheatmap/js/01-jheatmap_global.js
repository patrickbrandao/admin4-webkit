/*

	jheatmap - mapa de calor em colmeia

	Cada hexagono e' uma celula com ate tres medidas:

		kind   (inteiro)  categoria: define a cor. false = celula vazia, so o contorno
		value  (numero)   intensidade: define o brilho
		rate   (numero)   atividade por segundo: define o calor (tipo heat) e o contorno de marca

	Tipos (.type), o que o mapa desenha:

		map      cor pela categoria e brilho pela intensidade
		heat     map discreto no fundo e, por cima, a atividade em brasa com faiscas e ondas
		sweep    uma faixa acesa percorre as linhas, de cima para baixo (leitura em andamento)
		split    proporcao entre categorias: cada celula vale 1/N do total (.shares)
		label    poucas celulas grandes, com nome e valor
		field    campo de colunas de pedra com uma faixa de luz (tela ociosa)
		pattern  fundo de pagina: malha de contornos com algumas celulas acesas

	Estilos (.style), as cores: basalt, amethyst, glass, stone, honeycomb e diagram.
	Cada um tem css proprio em css/NN-jheatmap_<estilo>.css

	Exemplo:

		jheatmap('id_do_div', {
			type: 'heat',
			title: 'Portas',
			kinds: { 0: {label: 'Fibra'}, 1: {label: 'Radio'} },
			cells: [ {kind: 0, value: 12, rate: 3, label: 'porta 1'}, {kind: 1, value: 2} ],
			oncellclick: function(_nid, _index, _cell){ }
		});

	Dados: lista de objetos em .cells ou, para mapas grandes, uma lista por medida
	(menor no JSON): {kind: [0,0,1], value: [12,3,0], rate: [3,0,0]}. As duas formas valem
	na configuracao, em jheatmap_set() e na resposta remota (loadmethod: 'json').

	API (_xid = id do elemento ou _nid):

		jheatmap(_sid, _config)               criar o mapa, retorna _nid
		jheatmap_set(_xid, _data)             trocar os dados (kind, value, rate, cells, shares, sweep, note...)
		jheatmap_set_cell(_xid, _index, _cell) trocar uma celula
		jheatmap_hit(_xid, _index, _count)    registrar um acontecimento na celula; o brilho some aos poucos
		jheatmap_refresh(_xid, _config)       mudar opcoes e redesenhar
		jheatmap_cell(_xid, _index)           dados de uma celula
		jheatmap_obj(_xid)                    objeto do mapa
		jheatmap_destroy(_xid)                remover o mapa

		jheatmap_color(_heat)                 cor da escala de brasa para um calor de 0 a 1
		jheatmap_wait_html(_label)            html do indicador de espera (tres hexagonos em onda)

	Desenho, medidas e cores adaptados do Basalt (https://github.com/jesdga95/basalt),
	Copyright (c) 2026 Jesus Gulfo, licenca MIT: assets/licenses/basalt.txt

*/

	// mapas existentes: _nid => objeto do mapa
	jheatmap_list = {};

	jheatmap_global = {
		types: {map: true, heat: true, sweep: true, split: true, label: true, field: true, pattern: true},

		// .type: tipo usado quando o usuario nao informa um
		// .hollow: categorias desenhadas vazadas (escuras, com contorno)
		// .mark: categorias que ganham contorno de destaque enquanto houver atividade
		// .align: posicao da colmeia que nao ocupa toda a largura
		// .block: preferir um bloco completo, sem linha pela metade
		styles: {
			basalt:    {type: 'heat',    align: 'left',   block: true,  hollow: {2: true, 3: true}, mark: {}},
			amethyst:  {type: 'heat',    align: 'center', block: true,  hollow: {2: true, 3: true}, mark: {}},
			glass:     {type: 'map',     align: 'center', block: false, hollow: {}, mark: {2: true, 3: true}},
			stone:     {type: 'field',   align: 'center', block: false, hollow: {}, mark: {}},
			honeycomb: {type: 'pattern', align: 'center', block: false, hollow: {}, mark: {}},
			diagram:   {type: 'label',   align: 'center', block: false, hollow: {}, mark: {}}
		},

		// opacidade das celulas [parada, muito usada], por tipo
		opacity: {
			map:   [0.30, 1],
			heat:  [0.14, 0.40],
			sweep: [0.16, 0.16]
		},

		// brasa: calor (0 a 1) => cor
		heat_scale: [
			[0,    [42, 51, 60]],
			[0.30, [90, 42, 30]],
			[0.48, [184, 64, 26]],
			[0.64, [242, 102, 43]],
			[0.82, [255, 181, 71]],
			[1,    [255, 241, 214]]
		],

		// tons de pedra do tipo field
		stone: {
			base: [[26, 32, 37], [34, 42, 49], [40, 49, 58], [44, 53, 62], [31, 38, 44]],
			light: [92, 104, 116],
			emblem: [70, 82, 94],
			hot: [[184, 64, 26], [242, 102, 43], [255, 181, 71]]
		},

		cells: 576,				// celulas quando nao ha dados (tipo split)
		frame_heat: 0.022,		// segundos entre quadros: cerca de 45 por segundo
		frame_field: 0.125		// o campo de pedra muda devagar: 8 por segundo bastam
	};
