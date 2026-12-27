<?php
	// @title: Metal líquido com Lucide
	// @description: Galeria do estilo metal com ícones Lucide: presets, tamanhos, formas, posição do ícone, cores, intensidade, estados e aplicações prontas (player, chat, dock, chamada).
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// base de todos os exemplos: icones Lucide (icon_prefix) na cor do texto (icon_mask)
	function metal(_sid, _options){
		var _cfg = {
			style: 'metal',
			metal_theme: 'dark',
			icon_prefix: 'lu',
			icon_mask: true,
			onclick: function(_nid, _bid, _obj){
				stdlib.set_html('mtl_log', _sid + ' &rarr; ' + _bid + ' (ícone lu:' + _obj.icon + ')');
			}
		};
		for(var _k in _options) _cfg[_k] = _options[_k];
		return ubuttons(_sid, _cfg);
	}

	// 1. presets nos temas escuro e claro
	var _presets = {chromatic: 'sparkles', silver: 'shield', gold: 'crown'};
	for(var _preset in _presets){
		metal('mtl_dark_' + _preset, {
			metal_preset: _preset,
			menu: {
				main: {label: _preset, icon: _presets[_preset]},
				add:  {icon: 'plus', description: 'Adicionar'},
				go:   {icon: 'arrow-up', description: 'Enviar'}
			}
		});
		metal('mtl_light_' + _preset, {
			metal_preset: _preset,
			metal_theme: 'light',
			menu: {
				main: {label: _preset, icon: _presets[_preset]},
				add:  {icon: 'plus', description: 'Adicionar'},
				go:   {icon: 'arrow-up', description: 'Enviar'}
			}
		});
	}

	// 2. tamanhos: a classe da opcao "css" muda altura, raio e icone
	var _sizes = ['sm', 'md', 'lg', 'xl'];
	for(var _i = 0; _i < _sizes.length; _i++){
		metal('mtl_size_' + _sizes[_i], {
			css: 'mtl-' + _sizes[_i],
			menu: {
				save: {label: 'Salvar', icon: 'save'},
				bell: {icon: 'bell', description: 'Avisos'}
			}
		});
	}

	// 3. formas: o anel acompanha o border-radius do botao
	metal('mtl_shape_pill',  { menu: { a: {label: 'Pílula', icon: 'pill'}, b: {icon: 'circle', description: 'Círculo'} } });
	metal('mtl_shape_round', { css: 'mtl-round',  metal_preset: 'silver', menu: { a: {label: 'Arredondado', icon: 'square-round-corner'}, b: {icon: 'square', description: 'Quadrado'} } });
	metal('mtl_shape_sharp', { css: 'mtl-sharp',  metal_preset: 'gold',   menu: { a: {label: 'Reto', icon: 'ruler'}, b: {icon: 'hash', description: 'Quadrado reto'} } });

	// 4. posicao do icone: esquerda, direita, com atalho de teclado e em cima
	metal('mtl_pos_left',  { menu: { a: {label: 'Baixar', icon: 'download'} } });
	metal('mtl_pos_right', { css: 'mtl-icon-right', menu: { a: {label: 'Continuar', icon: 'arrow-right'}, b: {label: 'Abrir site', icon: 'external-link'} } });
	metal('mtl_pos_kbd',   { menu: { a: {label: 'Buscar <kbd>Ctrl K</kbd>', icon: 'search'} } });
	metal('mtl_pos_top', {
		css: 'mtl-tile',
		metal_preset: 'silver',
		menu: {
			server: {label: 'Servidores', icon: 'server'},
			db:     {label: 'Bancos',     icon: 'database'},
			net:    {label: 'Redes',      icon: 'network'},
			cloud:  {label: 'Nuvem',      icon: 'cloud'}
		}
	});

	// 5. cores: "variant" cria a classe ubutton_var_<nome>, que troca --ubm-surface e --ubm-ink
	var _colors = {
		ok:   {label: 'Aprovar', icon: 'check',          variant: 'ok'},
		info: {label: 'Detalhes', icon: 'info',          variant: 'info'},
		warn: {label: 'Atenção', icon: 'triangle-alert', variant: 'warn'},
		del:  {label: 'Excluir', icon: 'trash-2',        variant: 'danger'},
		ai:   {label: 'Gerar',   icon: 'wand-sparkles',  variant: 'violet'}
	};
	metal('mtl_color_surface',  { metal_preset: 'silver', menu: _colors });

	// so' o icone colorido: a propriedade "icon" aceita classes extras
	metal('mtl_color_icon', {
		menu: {
			heart: {label: 'Curtir',   icon: 'heart mtl-ink-red'},
			star:  {label: 'Favorito', icon: 'star mtl-ink-yellow'},
			leaf:  {label: 'Economia', icon: 'leaf mtl-ink-green'},
			drop:  {icon: 'droplet mtl-ink-blue', description: 'Cor'}
		}
	});

	// 6. intensidade (metal_strength) e halo (metal_glow)
	var _strengths = {25: 'signal-low', 50: 'signal-medium', 75: 'signal-high', 100: 'signal'};
	for(var _s in _strengths){
		metal('mtl_str_' + _s, { metal_strength: _s / 100, menu: { a: {label: _s + '%', icon: _strengths[_s]} } });
	}
	metal('mtl_glow_off', { metal_glow: false, menu: { a: {label: 'Sem halo', icon: 'lightbulb-off'} } });

	// 7. estados: liga/desliga, contador, carregando e desativado
	metal('mtl_toggle', {
		menu: {
			mic:  {icon: 'mic',  description: 'Microfone'},
			wifi: {icon: 'wifi', description: 'Wi-Fi'},
			lock: {icon: 'lock', description: 'Trava'},
			eye:  {icon: 'eye',  description: 'Visibilidade'}
		},
		onclick: function(_nid, _bid, _obj){
			var _off = {mic: 'mic-off', wifi: 'wifi-off', lock: 'lock-open', eye: 'eye-off'};
			var _is_on = (_obj.icon == _bid);
			ubuttons_btn_reload('mtl_toggle', _bid, {
				icon: _is_on ? _off[_bid] : _bid,
				variant: _is_on ? 'danger' : ''
			});
		}
	});

	var _likes = 41;
	metal('mtl_like', {
		metal_preset: 'gold',
		menu: { like: {label: '41', icon: 'thumbs-up', description: 'Curtir'} },
		onclick: function(){
			_likes++;
			ubuttons_btn_reload('mtl_like', 'like', {label: '' + _likes});
		}
	});

	var _saving = false;
	metal('mtl_save', {
		menu: { save: {label: 'Publicar', icon: 'rocket'} },
		onclick: function(){
			if(_saving) return;
			_saving = true;
			ubuttons_btn_reload('mtl_save', 'save', {label: 'Publicando...', icon: 'loader-circle mtl-spin'});
			setTimeout(function(){
				ubuttons_btn_reload('mtl_save', 'save', {label: 'Publicado', icon: 'check', variant: 'ok'});
			}, 1800);
			setTimeout(function(){
				ubuttons_btn_reload('mtl_save', 'save', {label: 'Publicar', icon: 'rocket', variant: ''});
				_saving = false;
			}, 3400);
		}
	});

	metal('mtl_disabled', {
		menu: {
			a: {label: 'Bloqueado', icon: 'ban', status: 'disabled'},
			b: {icon: 'send', status: 'disabled', description: 'Enviar'}
		}
	});

	// 8. player: o botao central maior e' uma variante
	metal('mtl_player', {
		align: 'center',
		menu: {
			shuffle: {icon: 'shuffle',      description: 'Aleatório'},
			prev:    {icon: 'skip-back',    description: 'Anterior'},
			play:    {icon: 'play',         description: 'Tocar/pausar', variant: 'big'},
			next:    {icon: 'skip-forward', description: 'Próxima'},
			repeat:  {icon: 'repeat',       description: 'Repetir'}
		},
		onclick: function(_nid, _bid, _obj){
			if(_bid != 'play') return;
			ubuttons_btn_reload('mtl_player', 'play', {icon: _obj.icon == 'play' ? 'pause' : 'play'});
		}
	});

	// 9. chamada de video
	metal('mtl_call', {
		align: 'center',
		metal_preset: 'silver',
		css: 'mtl-lg',
		menu: {
			cam:    {icon: 'video',          description: 'Câmera'},
			screen: {icon: 'screen-share',   description: 'Compartilhar tela'},
			chat:   {icon: 'message-circle', description: 'Mensagens'},
			hang:   {icon: 'phone-off',      description: 'Desligar', variant: 'danger'}
		}
	});

	// 10. caixa de mensagem: acoes a esquerda e envio a direita (align do botao)
	metal('mtl_chat', {
		menu: {
			clip:  {icon: 'paperclip', description: 'Anexar'},
			web:   {label: 'Pesquisar', icon: 'globe'},
			send:  {icon: 'arrow-up', description: 'Enviar', align: 'right'}
		},
		onclick: function(_nid, _bid){
			if(_bid != 'send') return;
			var _input = stdlib.getdom('mtl_chat_text');
			stdlib.set_html('mtl_log', _input.value == '' ? 'mtl_chat: digite uma mensagem' : 'mtl_chat: mensagem enviada');
			_input.value = '';
		}
	});

	// 11. dock vertical
	metal('mtl_dock', {
		css: 'mtl-dock mtl-round',
		menu: {
			home:  {icon: 'house',        description: 'Início'},
			chart: {icon: 'chart-column', description: 'Relatórios'},
			users: {icon: 'users',        description: 'Usuários'},
			conf:  {icon: 'settings',     description: 'Configurações'}
		}
	});

	// 12. chamadas para acao, uma por plano
	metal('mtl_plan_free', { css: 'mtl-block', metal_preset: 'silver',    metal_theme: 'light', menu: { a: {label: 'Comecar gratis',  icon: 'user-plus'} } });
	metal('mtl_plan_pro',  { css: 'mtl-block', metal_preset: 'chromatic', menu: { a: {label: 'Assinar o Pro',   icon: 'zap'} } });
	metal('mtl_plan_gold', { css: 'mtl-block', metal_preset: 'gold',      menu: { a: {label: 'Falar com vendas', icon: 'gem'} } });

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<style>
	/* pagina */
	.mtl-page { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr)); gap: 16px; font: 13px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
	.mtl-card { min-width: 0; padding: 20px 22px; border-radius: 14px; background: #0b0b0c; color: #f2f2f2; color-scheme: dark; }
	.mtl-card.mtl-light { background: #f4f4f4; color: #1d1d1d; color-scheme: light; }
	.mtl-wide { grid-column: 1 / -1; }
	.mtl-card h3 { margin: 0 0 12px 0; font-size: 13px; font-weight: 600; color: inherit; }
	.mtl-card p { margin: 12px 0 2px 0; font-size: 12px; color: #9a9aa2; }
	.mtl-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px; }
	#mtl_log { position: sticky; bottom: 0; z-index: 10; margin: 16px 0 0 0; padding: 8px 12px; border-radius: 8px; background: #e9e9ec; color: #333; font: 12px/1.4 monospace; }

	/* tamanhos */
	div.ubuttons_metal.mtl-sm button.ubutton_unit { height: 30px; min-width: 30px; padding: 0 14px; border-radius: 15px; font-size: 12px; }
	div.ubuttons_metal.mtl-sm button.ubutton_metal_circle { width: 30px; padding: 0; }
	div.ubuttons_metal.mtl-sm span.ubutton_icon { width: 13px; height: 13px; }
	div.ubuttons_metal.mtl-lg button.ubutton_unit { height: 50px; min-width: 50px; padding: 0 26px; border-radius: 25px; font-size: 16px; }
	div.ubuttons_metal.mtl-lg button.ubutton_metal_circle { width: 50px; padding: 0; }
	div.ubuttons_metal.mtl-lg span.ubutton_icon { width: 20px; height: 20px; }
	div.ubuttons_metal.mtl-xl button.ubutton_unit { height: 64px; min-width: 64px; padding: 0 34px; border-radius: 32px; font-size: 20px; }
	div.ubuttons_metal.mtl-xl button.ubutton_metal_circle { width: 64px; padding: 0; }
	div.ubuttons_metal.mtl-xl span.ubutton_icon { width: 26px; height: 26px; }
	div.ubuttons_metal.mtl-lg span.ubutton_metal_inner,
	div.ubuttons_metal.mtl-xl span.ubutton_metal_inner,
	div.ubuttons_metal button.ubutton_var_big span.ubutton_metal_inner { border-radius: 50%; }

	/* formas */
	div.ubuttons_metal.mtl-round button.ubutton_unit { border-radius: 11px; }
	div.ubuttons_metal.mtl-round span.ubutton_metal_inner { border-radius: 8px; }
	div.ubuttons_metal.mtl-sharp button.ubutton_unit { border-radius: 2px; }
	div.ubuttons_metal.mtl-sharp span.ubutton_metal_inner { border-radius: 0; }

	/* posicao do icone */
	div.ubuttons_metal.mtl-icon-right span.ubutton_button_inside { flex-direction: row-reverse; }
	div.ubuttons_metal.mtl-tile button.ubutton_unit { width: 92px; height: 78px; padding: 0; margin: 0 10px 10px 0; border-radius: 16px; font-size: 12px; }
	div.ubuttons_metal.mtl-tile span.ubutton_button_inside { flex-direction: column; }
	div.ubuttons_metal.mtl-tile span.ubutton_icon { width: 24px; height: 24px; }
	div.ubuttons_metal kbd { margin-left: 8px; padding: 2px 6px; border-radius: 5px; background: rgba(255, 255, 255, 0.12); font: 11px/1 monospace; }

	/* cores da superficie, por variante */
	div.ubuttons_metal button.ubutton_unit.ubutton_var_ok     { --ubm-surface: #12382a; --ubm-surface-hover: #184a37; --ubm-ink: #a5f0cb; }
	div.ubuttons_metal button.ubutton_unit.ubutton_var_info   { --ubm-surface: #13304f; --ubm-surface-hover: #1a3f67; --ubm-ink: #b3d9ff; }
	div.ubuttons_metal button.ubutton_unit.ubutton_var_warn   { --ubm-surface: #46330c; --ubm-surface-hover: #5a4210; --ubm-ink: #ffdf94; }
	div.ubuttons_metal button.ubutton_unit.ubutton_var_danger { --ubm-surface: #4d1a1d; --ubm-surface-hover: #652226; --ubm-ink: #ffc0c0; }
	div.ubuttons_metal button.ubutton_unit.ubutton_var_violet { --ubm-surface: #33205c; --ubm-surface-hover: #422a76; --ubm-ink: #dccbff; }

	/* cor so' no icone (a mascara usa a cor do texto) */
	.mtl-ink-red { color: #ff7b7b; }
	.mtl-ink-yellow { color: #ffd45e; }
	.mtl-ink-green { color: #7ee0a3; }
	.mtl-ink-blue { color: #7cc0ff; }

	/* carregando */
	.mtl-spin { animation: mtl_spin 0.9s linear infinite; }
	@keyframes mtl_spin { to { transform: rotate(360deg); } }

	/* aplicacoes */
	div.ubuttons_metal button.ubutton_unit.ubutton_var_big { width: 60px; height: 60px; border-radius: 30px; }
	div.ubuttons_metal button.ubutton_var_big span.ubutton_icon { width: 24px; height: 24px; }
	.mtl-chat { padding: 12px; border: 1px solid #303034; border-radius: 18px; background: #161618; }
	.mtl-chat textarea { display: block; box-sizing: border-box; width: 100%; height: 54px; margin: 0 0 8px 0; padding: 6px; border: 0; outline: 0; resize: none; background: transparent; color: #f2f2f2; font: inherit; font-size: 14px; }
	.mtl-chat:focus-within { border-color: #6b6b75; }
	div.ubuttons_metal.mtl-dock { display: inline-flex; flex-direction: column; gap: 10px; padding: 10px; border: 1px solid #303034; border-radius: 20px; background: #161618; }
	div.ubuttons_metal.mtl-dock button.ubutton_unit { margin: 0; }
	.mtl-plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px; }
	.mtl-plan { padding: 18px; border: 1px solid #303034; border-radius: 14px; background: #161618; }
	.mtl-plan.mtl-light { background: #f4f4f4; color: #1d1d1d; }
	.mtl-plan strong { display: block; font-size: 20px; margin-bottom: 14px; }
	div.ubuttons_metal.mtl-block { padding: 0; }
	div.ubuttons_metal.mtl-block button.ubutton_unit { width: 100%; }
</style>

<div class="mtl-page">

	<div class="mtl-card">
		<h3>Presets no tema escuro</h3>
		<div id="mtl_dark_chromatic"></div>
		<div id="mtl_dark_silver"></div>
		<div id="mtl_dark_gold"></div>
	</div>

	<div class="mtl-card mtl-light">
		<h3>Presets no tema claro</h3>
		<div id="mtl_light_chromatic"></div>
		<div id="mtl_light_silver"></div>
		<div id="mtl_light_gold"></div>
	</div>

	<div class="mtl-card mtl-wide">
		<h3>Tamanhos</h3>
		<div class="mtl-row">
			<div id="mtl_size_sm"></div>
			<div id="mtl_size_md"></div>
			<div id="mtl_size_lg"></div>
			<div id="mtl_size_xl"></div>
		</div>
	</div>

	<div class="mtl-card">
		<h3>Formas</h3>
		<div id="mtl_shape_pill"></div>
		<div id="mtl_shape_round"></div>
		<div id="mtl_shape_sharp"></div>
	</div>

	<div class="mtl-card">
		<h3>Intensidade e halo</h3>
		<div class="mtl-row">
			<div id="mtl_str_25"></div>
			<div id="mtl_str_50"></div>
			<div id="mtl_str_75"></div>
			<div id="mtl_str_100"></div>
			<div id="mtl_glow_off"></div>
		</div>
	</div>

	<div class="mtl-card mtl-wide">
		<h3>Posição do ícone</h3>
		<div class="mtl-row">
			<div id="mtl_pos_left"></div>
			<div id="mtl_pos_right"></div>
			<div id="mtl_pos_kbd"></div>
		</div>
		<p>Ícone em cima do texto</p>
		<div id="mtl_pos_top"></div>
	</div>

	<div class="mtl-card mtl-wide">
		<h3>Cores</h3>
		<div id="mtl_color_surface"></div>
		<p>Cor somente no ícone</p>
		<div id="mtl_color_icon"></div>
	</div>

	<div class="mtl-card mtl-wide">
		<h3>Estados (clique para testar)</h3>
		<div class="mtl-row">
			<div><p>Liga/desliga</p><div id="mtl_toggle"></div></div>
			<div><p>Contador</p><div id="mtl_like"></div></div>
			<div><p>Carregando</p><div id="mtl_save"></div></div>
			<div><p>Desativado</p><div id="mtl_disabled"></div></div>
		</div>
	</div>

	<div class="mtl-card">
		<h3>Player de música</h3>
		<div id="mtl_player"></div>
	</div>

	<div class="mtl-card">
		<h3>Chamada de vídeo</h3>
		<div id="mtl_call"></div>
	</div>

	<div class="mtl-card">
		<h3>Caixa de mensagem</h3>
		<div class="mtl-chat">
			<textarea id="mtl_chat_text" placeholder="Escreva uma mensagem" aria-label="Mensagem"></textarea>
			<div id="mtl_chat"></div>
		</div>
	</div>

	<div class="mtl-card">
		<h3>Dock vertical</h3>
		<div id="mtl_dock"></div>
	</div>

	<div class="mtl-card mtl-wide">
		<h3>Chamadas para ação</h3>
		<div class="mtl-plans">
			<div class="mtl-plan mtl-light"><strong>Gratis</strong><div id="mtl_plan_free"></div></div>
			<div class="mtl-plan"><strong>Pro</strong><div id="mtl_plan_pro"></div></div>
			<div class="mtl-plan"><strong>Empresas</strong><div id="mtl_plan_gold"></div></div>
		</div>
	</div>

</div>

<div id="mtl_log" role="status">Clique em um botão para ver o evento</div>

<!-- //@html-end -->
