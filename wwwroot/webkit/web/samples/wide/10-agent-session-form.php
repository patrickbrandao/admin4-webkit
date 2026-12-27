<?php
	// @title: Janela AgentSessionForm
	// @description: Janelas no visual MinUI (xwhite claro e xblack escuro) montadas 100% com componentes procedurais no onload da wide: chip de subagentes (ubuttons), compositor (uform layout:'composer') com área de texto (uform_input), botão de anexos (ubuttons + jsmenu), seletores de modelo e esforço (uform_select), dica de atalho (uform_text) e envio (submit).
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// monta todos os componentes internos de uma janela AgentSessionForm no onload
	var _mount = function(_wnid){
		var _sid = wide_var(_wnid, 'sid');
		var _body = wide_var(_wnid, 'domid');
		var _fid = _sid + '_form';
		var _agents_sid = _sid + '_agents';
		var _agents_count = 0;

		// 1. botao em pilula "0 subagents"
		ubuttons(_agents_sid, {
			parent: _body,
			style: 'minui',
			variant: 'pill',
			menu: {
				subagents: {
					label: '0 subagents',
					icon: 'lu:layout-grid',
					description: 'Clique para simular subagentes ativos',
					onclick: function(){
						_agents_count = (_agents_count + 1) % 4;
						var _txt = _agents_count + (_agents_count == 1 ? ' subagent' : ' subagents');
						ubuttons_btn_reload(_agents_sid, 'subagents', { label: _txt });
					}
				}
			}
		});

		// 2. formulario compositor (poco + area de texto + barra inferior)
		uform(_fid, {
			parent: _body,
			style: 'minui',
			layout: 'composer',
			fields: {
				// area de texto padrao chat
				prompt: {
					type: 'textarea',
					placeholder: 'Ask anything...',
					resize: false,
					oninput: function(_inid, _val){
						uform_submit_status(_fid, stdlib.trim(_val) != '');
					},
					onkeydown: function(_inid, _val, _ev){
						if(_ev && _ev.keyCode == 13 && (_ev.metaKey || _ev.ctrlKey)){
							if(stdlib.trim(_val) != '') uform_submit(_fid);
							return false;
						}
					}
				},

				// barra inferior: "+" para anexos (abre jsmenu)
				attach: {
					zone: 'foot',
					type: 'button',
					variant: 'ghost',
					icon: 'lu:plus',
					description: 'Anexar contexto',
					onclick: function(_bnid, _bid, _bobj){
						jsmenu(_sid + '_attach_menu', {
							style: 'minui',
							icon_prefix: 'lu',
							position: _bobj.domid,
							align: 'left',
							valign: 'bottom',
							menu: {
								file:   { label: 'Anexar arquivo', icon: 'lu:paperclip' },
								doc:    { label: 'Adicionar contexto', icon: 'lu:file-text' },
								image:  { label: 'Colar imagem', icon: 'lu:image' },
								folder: { label: 'Pasta do projeto', icon: 'lu:folder', separator: 'before' }
							},
							onclick: function(_mnid, _mid, _mobj){
								stdlib.set_html('asf_log', '[' + _sid + '] anexo selecionado: ' + _mobj.label);
							}
						});
					}
				},

				// seletor de modelo
				model: {
					zone: 'foot',
					type: 'select',
					value: 'opus55',
					menu: {
						opus55:   'Claude Opus 5.5',
						sonnet45: 'Claude Sonnet 4.5',
						gpt52:    'GPT-5.2',
						gemini3:  'Gemini 3 Pro'
					}
				},

				// seletor de esforco
				effort: {
					zone: 'foot',
					type: 'select',
					variant: 'faint',
					value: 'high',
					menu: {
						low:    'Low',
						medium: 'Medium',
						high:   'High',
						max:    'Max'
					}
				},

				// instrucao de atalho alinhada a direita
				hint: {
					zone: 'foot',
					push: 'right',
					type: 'hint',
					label: 'Queue &#8984;&#8629;'
				},

				// botao circular de envio
				send: {
					zone: 'foot',
					type: 'submit',
					variant: 'send',
					icon: 'lu:arrow-up',
					label: '',
					status: 'disabled',
					description: 'Enviar mensagem'
				}
			},

			onsubmit: function(_fnid, _values){
				if(stdlib.trim(_values.prompt) == '') return false;
				stdlib.set_html('asf_log',
					'[' + _sid + '] enviado -> model=' + _values.model
					+ ' | effort=' + _values.effort
					+ ' | prompt="' + stdlib.htmlentities(_values.prompt) + '"'
				);
				uform_set(_fnid, 'prompt', '');
				uform_submit_status(_fnid, false);
				return false;
			}
		});
	};

	// 360x200 no total: conteudo de 344x154 + moldura do estilo (16x46)
	wide('asf_light', {
		style: 'xwhite',
		layout: 'stack',
		icon: 'lu:app-window',
		title: 'OpenCode',
		subtitle: '~/code/hex',
		width: 344, height: 154,
		x: 20, y: 72,
		minimize: 0, resizable: 0, scroll: false,
		onload: _mount
	});

	wide('asf_dark', {
		style: 'xblack',
		layout: 'stack',
		icon: 'lu:app-window',
		title: 'OpenCode',
		subtitle: '~/code/hex',
		width: 344, height: 154,
		x: 440, y: 72,
		minimize: 0, resizable: 0, scroll: false,
		onload: _mount
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-row"><button type="button" class="demo-button" onclick="wide_closeall();">Fechar todas as janelas</button></div>
<div class="demo-output" id="asf_log" style="margin: 260px 0 0 0;"></div>


<!-- //@html-end -->
