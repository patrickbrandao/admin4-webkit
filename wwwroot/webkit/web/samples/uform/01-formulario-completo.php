<?php
	// @title: Formulário completo
	// @description: Um uform com todos os tipos de campo, validação, carga inicial remota (datasource) e gravação remota (dataset).

	// Exemplo do widget uForm.
	//
	// O uform() agrupa varios subcomponentes (inputbox, selectbox, checkbox,
	// checklist, radiobox, rating, slider, ubuttons, jwtable) sob um unico
	// objeto, com validacao por tipo, carga remota (datasource) e gravacao
	// remota (dataset).
	//
	// Cada campo declarado em 'fields' precisa de um 'domid' apontando para
	// uma DIV existente no HTML — o uform constroi o controle dentro dela.

	$me = 'demo';

?>

<script language="javascript">

	function widget_boot(){

//@script-start

	uform('<?php echo $me; ?>_form', {

		// estilo repassado a todos os subcomponentes: me, web, xp, vista, win7
		style: 'win7',

		// valores iniciais (sobrescritos pelo datasource quando ele responde)
		values: {
			nome: '', login: '', email: '', porta: 80
		},

		fields: {

			// ---- texto e validacao por tipo ------------------------------
			nome: {
				domid: '<?php echo $me; ?>_nome',
				type: 'fullname',           // exige pelo menos duas palavras
				icon: 'user',
				width: 260
			},
			login: {
				domid: '<?php echo $me; ?>_login',
				type: 'username',
				icon: 'user-business',
				width: 260
			},
			senha: {
				domid: '<?php echo $me; ?>_senha',
				type: 'password',
				icon: 'key',
				width: 260,
				validation: {optional: true}
			},
			email: {
				domid: '<?php echo $me; ?>_email',
				type: 'email',
				icon: 'mail',
				width: 260
			},
			site: {
				domid: '<?php echo $me; ?>_site',
				type: 'url',
				icon: 'globe',
				width: 260,
				validation: {optional: true}
			},

			// ---- tipos de rede -------------------------------------------
			ipv4: {
				domid: '<?php echo $me; ?>_ipv4',
				type: 'ipv4',
				icon: 'ipv4-box',
				width: 200
			},
			rede6: {
				domid: '<?php echo $me; ?>_rede6',
				type: 'net6',
				icon: 'ipv6-box',
				width: 260
			},
			mac: {
				domid: '<?php echo $me; ?>_mac',
				type: 'mac',
				icon: 'network-ethernet',
				width: 200
			},

			// ---- numericos, moeda, data e cor ----------------------------
			porta: {
				domid: '<?php echo $me; ?>_porta',
				type: 'number',
				icon: 'gear-small',
				width: 100
			},
			mensal: {
				domid: '<?php echo $me; ?>_mensal',
				type: 'money',
				icon: 'money',
				width: 140
			},
			validade: {
				domid: '<?php echo $me; ?>_validade',
				type: 'date',               // abre o calendario do jsmenu
				icon: 'calendar',
				width: 140
			},
			cor: {
				domid: '<?php echo $me; ?>_cor',
				type: 'color',
				width: 140
			},

			// ---- selectbox ------------------------------------------------
			perfil: {
				domid: '<?php echo $me; ?>_perfil',
				type: 'select',
				icon: 'user-group',
				width: 260,
				autoselect: true,
				menu: {
					1: {label: 'Somente leitura', icon: 'lock',      value: 1},
					2: {label: 'Operador',         icon: 'user',      value: 2},
					3: {label: 'Administrador',    icon: 'user-business',  value: 3}
				}
			},

			// ---- radiobox -------------------------------------------------
			idioma: {
				domid: '<?php echo $me; ?>_idioma',
				type: 'radio',
				layout: 'vertical',
				autoselect: true,
				menu: {
					ptbr: {label: 'Português (BR)', icon: 'flag-green', value: 'ptbr'},
					enus: {label: 'English (US)',   icon: 'flag-blue', value: 'enus'},
					essa: {label: 'Español',        icon: 'flag-white', value: 'essa'}
				}
			},

			// ---- checkbox simples -----------------------------------------
			ativo: {
				domid: '<?php echo $me; ?>_ativo',
				type: 'checkbox',
				label: 'Conta habilitada',
				value: true
			},

			// ---- checklist (varios checkbox num objeto so) -----------------
			permissoes: {
				domid: '<?php echo $me; ?>_permissoes',
				type: 'checklist',
				menu: {
					leitura: {label: 'Ler',      icon: 'zone'},
					escrita: {label: 'Gravar',   icon: 'zone-plus'},
					remocao: {label: 'Remover',  icon: 'zone-minus'}
				}
			},

			// ---- rating e slider -------------------------------------------
			nota: {
				domid: '<?php echo $me; ?>_nota',
				type: 'rating',
				max: 10,
				value: 6
			},
			banda: {
				domid: '<?php echo $me; ?>_banda',
				type: 'slider',
				width: 260,
				min: 0,
				max: 100,
				value: 50
			},

			// ---- textarea ---------------------------------------------------
			observacao: {
				domid: '<?php echo $me; ?>_observacao',
				type: 'textarea',
				width: 400,
				height: 80,
				resize: false,
				validation: {optional: true}
			},

			// ---- botao de submissao ------------------------------------------
			// O tipo 'submit' e' quem dispara o dataset; o icone dele muda
			// sozinho conforme o estado (normal / precisa salvar / salvando / erro).
			_submit: {
				domid: '<?php echo $me; ?>_submit',
				type: 'submit',
				label: 'Salvar',
				icon: 'save',
				style: 'win7'
			}
		},

		// ENTER dentro de qualquer campo equivale a clicar em Salvar
		entersubmit: true,

		// ---- carga inicial dos valores ------------------------------------
		// A resposta e' um objeto plano {campo: valor}, mais 'version'.
		// O uform so aplica os valores quando version remota > version local.
		datasource: {
			url: '/web/samples/uform/json-uform.php',
			data: {console: 'datasource'},
			interval: 0
		},

		// ---- gravacao -------------------------------------------------------
		// Os valores do formulario sao anexados ao 'tdata' da requisicao.
		dataset: {
			url: '/web/samples/uform/json-uform.php',
			data: {console: 'dataset'}
		},

		// ---- eventos ---------------------------------------------------------
		onbuild: function(_nid){
			stdlib.set_html('<?php echo $me; ?>_log', 'formulário construído, nid=' + _nid);
		},

		// assinatura real: (_nid, _values, _src, _changed_field)
		//   _values        = objeto com TODOS os campos ja coletados
		//   _src           = origem da alteracao ('inlinechange', 'ds_read', ...)
		//   _changed_field = nome do campo que disparou
		onchange: function(_nid, _values, _src, _changed_field){
			stdlib.set_html('<?php echo $me; ?>_log',
				'alterado [' + _src + '] campo=' + _changed_field +
				' -> ' + _values[_changed_field]);
		},

		// (_nid, _values, _ret) — devolver false aqui cancela o bloqueio do submit
		onsubmiterror: function(_nid, _values, _ret){
			udialog({type: 'alert', title: 'Formulário', text: 'Há campos inválidos.'});
			return true;
		},

		onsetreply: function(_nid, _json, _values){
			_json = stdlib.objjoin(_json, {success: 0, errno: 0, error: ''});
			if(_json.success){
				udialog({
					type: 'info', title: 'Formulário',
					text: 'Dados enviados com sucesso.'
				});
			}else{
				udialog({
					type: 'error', title: 'Formulário',
					text: 'Falha ao gravar: ' + _json.error + ' (' + _json.errno + ')'
				});
			}
		}
	});

	// Leitura avulsa dos valores correntes, sem submeter.
	// uform_var(sid, propriedade) le qualquer campo do objeto do formulario.
	// (uform_obj() nao serve aqui: ele passa por cm_checkup() e devolve false)
	// Publicado em window porque este bloco roda dentro de widget_boot().
	window.<?php echo $me; ?>_dump = function(){
		var _values = uform_var('<?php echo $me; ?>_form', 'values');
		if(!_values) return;
		stdlib.set_html('<?php echo $me; ?>_log', stdlib.debugobj(_values));
	};

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-fit">

	<table border="0" cellpadding="2" cellspacing="0">
		<tr>
			<td align="right">Nome</td>
			<td><div id="<?php echo $me; ?>_nome"></div></td>
			<td width="30"></td>
			<td align="right">Perfil</td>
			<td><div id="<?php echo $me; ?>_perfil"></div></td>
		</tr>
		<tr>
			<td align="right">Login</td>
			<td><div id="<?php echo $me; ?>_login"></div></td>
			<td></td>
			<td align="right" valign="top">Idioma</td>
			<td rowspan="3"><div id="<?php echo $me; ?>_idioma"></div></td>
		</tr>
		<tr>
			<td align="right">Senha</td>
			<td><div id="<?php echo $me; ?>_senha"></div></td>
			<td></td>
			<td></td>
		</tr>
		<tr>
			<td align="right">E-mail</td>
			<td><div id="<?php echo $me; ?>_email"></div></td>
			<td></td>
			<td></td>
		</tr>
		<tr>
			<td align="right">Site</td>
			<td><div id="<?php echo $me; ?>_site"></div></td>
			<td></td>
			<td align="right">Ativo</td>
			<td><div id="<?php echo $me; ?>_ativo"></div></td>
		</tr>

		<tr><td colspan="5" height="12"></td></tr>

		<tr>
			<td align="right">IPv4</td>
			<td><div id="<?php echo $me; ?>_ipv4"></div></td>
			<td></td>
			<td align="right" valign="top">Permissões</td>
			<td rowspan="3"><div id="<?php echo $me; ?>_permissoes"></div></td>
		</tr>
		<tr>
			<td align="right">Rede IPv6</td>
			<td><div id="<?php echo $me; ?>_rede6"></div></td>
			<td></td>
			<td></td>
		</tr>
		<tr>
			<td align="right">MAC</td>
			<td><div id="<?php echo $me; ?>_mac"></div></td>
			<td></td>
			<td></td>
		</tr>

		<tr><td colspan="5" height="12"></td></tr>

		<tr>
			<td align="right">Porta</td>
			<td><div id="<?php echo $me; ?>_porta"></div></td>
			<td></td>
			<td align="right">Nota</td>
			<td><div id="<?php echo $me; ?>_nota"></div></td>
		</tr>
		<tr>
			<td align="right">Mensalidade</td>
			<td><div id="<?php echo $me; ?>_mensal"></div></td>
			<td></td>
			<td align="right">Banda</td>
			<td><div id="<?php echo $me; ?>_banda"></div></td>
		</tr>
		<tr>
			<td align="right">Validade</td>
			<td><div id="<?php echo $me; ?>_validade"></div></td>
			<td></td>
			<td align="right">Cor</td>
			<td><div id="<?php echo $me; ?>_cor"></div></td>
		</tr>

		<tr><td colspan="5" height="12"></td></tr>

		<tr>
			<td align="right" valign="top">Observação</td>
			<td colspan="4"><div id="<?php echo $me; ?>_observacao"></div></td>
		</tr>

		<tr><td colspan="5" height="12"></td></tr>

		<tr>
			<td></td>
			<td colspan="4">
				<div id="<?php echo $me; ?>_submit" style="display: inline-block;"></div>
				<span style="margin-left: 12px; cursor: pointer; text-decoration: underline;"
				      onclick="<?php echo $me; ?>_dump();">ver valores</span>
			</td>
		</tr>
	</table>

	<br />

	<!-- area de log dos eventos -->
	<div id="<?php echo $me; ?>_log"
	     style="padding: 6px; min-height: 18px; font-family: monospace; font-size: 11px;
	            border: 1px solid #888; background-color: rgba(0,0,0,0.25);"></div>

	<br />
	<div style="font-size: 11px;">
		Dica: grave com o login <b>root</b> para exercitar o ramo de erro do
		<i>onsetreply</i> — o endpoint devolve <code>success=0</code> nesse caso.
	</div>

</div>

<!-- //@html-end -->
