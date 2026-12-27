<?php
	// @title: Tema MinUI
	// @description: Variantes do tema MinUI (pill, ghost, circle e send) nos temas claro (minui-light) e escuro (minui-dark), com atualização procedural por ID.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _count_l = 0;
	var _count_d = 0;

	// 1. tema claro: pilulas com icone Lucide e atualizacao dinamica
	ubuttons('ub_minui_l_pill', {
		style: 'minui-light',
		variant: 'pill',
		menu: {
			agents: {
				label: '0 subagents',
				icon: 'lu:layout-grid',
				onclick: function(){
					_count_l = (_count_l + 1) % 4;
					ubuttons_btn_reload('ub_minui_l_pill', 'agents', {
						label: _count_l + (_count_l == 1 ? ' subagent' : ' subagents')
					});
				}
			},
			files: { label: 'Anexos', icon: 'lu:paperclip' },
			off:   { label: 'Inativo', icon: 'lu:lock', status: 'disabled' }
		},
		onclick: function(_nid, _bid, _obj){
			stdlib.set_html('ub_minui_log', 'minui-light click: ' + _bid + ' (' + _obj.label + ')');
		}
	});

	// 2. tema claro: variantes ghost, circle e send (ativo e desabilitado)
	ubuttons('ub_minui_l_act', {
		style: 'minui-light',
		menu: {
			plus:     { variant: 'ghost',  icon: 'lu:plus',     description: 'Adicionar' },
			clip:     { variant: 'circle', icon: 'lu:paperclip', description: 'Anexar' },
			send_on:  { variant: 'send',   icon: 'lu:arrow-up', description: 'Enviar (ativo)' },
			send_off: { variant: 'send',   icon: 'lu:arrow-up', status: 'disabled', description: 'Enviar (desabilitado)' }
		},
		onclick: function(_nid, _bid){
			stdlib.set_html('ub_minui_log', 'minui-light ação: ' + _bid);
		}
	});

	// 3. tema escuro: pilulas
	ubuttons('ub_minui_d_pill', {
		style: 'minui-dark',
		variant: 'pill',
		menu: {
			agents: {
				label: '0 subagents',
				icon: 'lu:layout-grid',
				onclick: function(){
					_count_d = (_count_d + 1) % 4;
					ubuttons_btn_reload('ub_minui_d_pill', 'agents', {
						label: _count_d + (_count_d == 1 ? ' subagent' : ' subagents')
					});
				}
			},
			files: { label: 'Anexos', icon: 'lu:paperclip' },
			off:   { label: 'Inativo', icon: 'lu:lock', status: 'disabled' }
		},
		onclick: function(_nid, _bid, _obj){
			stdlib.set_html('ub_minui_log', 'minui-dark click: ' + _bid + ' (' + _obj.label + ')');
		}
	});

	// 4. tema escuro: variantes ghost, circle e send
	ubuttons('ub_minui_d_act', {
		style: 'minui-dark',
		menu: {
			plus:     { variant: 'ghost',  icon: 'lu:plus',     description: 'Adicionar' },
			clip:     { variant: 'circle', icon: 'lu:paperclip', description: 'Anexar' },
			send_on:  { variant: 'send',   icon: 'lu:arrow-up', description: 'Enviar (ativo)' },
			send_off: { variant: 'send',   icon: 'lu:arrow-up', status: 'disabled', description: 'Enviar (desabilitado)' }
		},
		onclick: function(_nid, _bid){
			stdlib.set_html('ub_minui_log', 'minui-dark ação: ' + _bid);
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:flex; gap:16px; flex-wrap:wrap;">
	<div style="background:#fcfcfb; border:1px solid rgba(0,0,0,0.1); border-radius:14px; padding:18px 20px; min-width:300px;">
		<div style="font-size:11px; color:#85858e; margin-bottom:10px;">minui-light &mdash; pill</div>
		<div id="ub_minui_l_pill"></div>
		<div style="font-size:11px; color:#85858e; margin:16px 0 10px 0;">minui-light &mdash; ghost / circle / send</div>
		<div id="ub_minui_l_act"></div>
	</div>

	<div style="background:#0c0c0e; border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:18px 20px; min-width:300px;">
		<div style="font-size:11px; color:#6a6a70; margin-bottom:10px;">minui-dark &mdash; pill</div>
		<div id="ub_minui_d_pill"></div>
		<div style="font-size:11px; color:#6a6a70; margin:16px 0 10px 0;">minui-dark &mdash; ghost / circle / send</div>
		<div id="ub_minui_d_act"></div>
	</div>
</div>

<div id="ub_minui_log" style="margin:16px 0 0 0; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
