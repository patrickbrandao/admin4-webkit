<?php
	// @title: Compositor MinUI (layout composer)
	// @description: Modo layout:'composer' do uform nos temas minui-light e minui-dark fora de janela wide: monta o poço, textarea, botão de anexos, seletores, dica e submit por código procedural.
	// @stage: 240
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _make_composer = function(_fid, _parent, _style){
		uform(_fid, {
			parent: _parent,
			style: _style,
			layout: 'composer',
			fields: {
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
				attach: {
					zone: 'foot',
					type: 'button',
					variant: 'ghost',
					icon: 'lu:plus',
					description: 'Anexar',
					onclick: function(_bnid, _bid, _bobj){
						jsmenu(_fid + '_attach_menu', {
							style: _style,
							icon_prefix: 'lu',
							position: _bobj.domid,
							align: 'left',
							valign: 'bottom',
							menu: {
								file:  { label: 'Anexar arquivo', icon: 'lu:paperclip' },
								image: { label: 'Colar imagem',   icon: 'lu:image' }
							},
							onclick: function(_mnid, _mid, _mobj){
								stdlib.set_html('cmp_log', '[' + _fid + '] anexo: ' + _mobj.label);
							}
						});
					}
				},
				model: {
					zone: 'foot',
					type: 'select',
					value: 'opus55',
					menu: {
						opus55:   'Claude Opus 5.5',
						sonnet45: 'Claude Sonnet 4.5',
						gpt52:    'GPT-5.2'
					}
				},
				effort: {
					zone: 'foot',
					type: 'select',
					variant: 'faint',
					value: 'high',
					menu: { low: 'Low', medium: 'Medium', high: 'High' }
				},
				hint: {
					zone: 'foot',
					push: 'right',
					type: 'hint',
					label: 'Queue &#8984;&#8629;'
				},
				send: {
					zone: 'foot',
					type: 'submit',
					variant: 'send',
					icon: 'lu:arrow-up',
					label: '',
					status: 'disabled',
					description: 'Enviar'
				}
			},
			onsubmit: function(_fnid, _values){
				if(stdlib.trim(_values.prompt) == '') return false;
				stdlib.set_html('cmp_log',
					'[' + _fid + '] model=' + _values.model
					+ ' | effort=' + _values.effort
					+ ' | prompt="' + stdlib.htmlentities(_values.prompt) + '"'
				);
				uform_set(_fnid, 'prompt', '');
				uform_submit_status(_fnid, false);
				return false;
			}
		});
	};

	// 1. compositor no tema claro
	_make_composer('cmp_light', 'cmp_stage_light', 'minui-light');

	// 2. compositor no tema escuro
	_make_composer('cmp_dark', 'cmp_stage_dark', 'minui-dark');

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:flex; gap:18px; flex-wrap:wrap;">
	<div id="cmp_stage_light" style="width:340px; height:124px; background:#fcfcfb; border:1px solid rgba(0,0,0,0.1); border-radius:16px; padding:10px; display:flex; flex-direction:column;"></div>
	<div id="cmp_stage_dark" style="width:340px; height:124px; background:#0c0c0e; border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:10px; display:flex; flex-direction:column;"></div>
</div>

<div id="cmp_log" style="margin:16px 0 0 0; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
