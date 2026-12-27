// Classe css do icone de um item ('' se vazio ou invalido, para cair no icone padrao)
function jstree_icon_class(_nid, _icon){
	if('string'!=typeof(_icon) || _icon=='') return '';
	var _cls = stdlib.icon_class(_icon, jstree_list[_nid].icon_prefix);
	return (_cls=='' ? '' : jstree_list[_nid].style_prefix + _cls);
}

// treenode object
jstree_construtor.prototype.add = function(id, obj){
	var _obj = jstree_menu_properties(id, obj);
	// criar objeto do item
	var _icon = jstree_icon_class(this.nid, _obj.icon);
	var _icon_open = jstree_icon_class(this.nid, _obj.icon_open);
	if(_icon_open=='') _icon_open = (_icon=='' ? 'jstree_node_folder_opened' : _icon);

	var _item = {};
	_item.id = _obj._id;
	_item.pid = _obj._parent_id;
	_item.name = _obj.label;
	_item.item_id = id;
	_item._item_id = id;
	_item.title = _obj.description;
	_item.icon = _icon;
	_item.icon_open = _icon_open;
	_item._isopen = _obj.start_open;
	_item._isselected = _obj.start_selected;
	_item._select = _obj.select;
	_item._linesub = false;
	_item._hc = false;
	_item._ai = 0;
	_item._p;
	this.mynodes[this.mynodes.length] = _item;
};


// Open/close all nodes
jstree_construtor.prototype.open_all = function(){
	this.do_open_all(true);
};
jstree_construtor.prototype.close_all = function(){
	this.do_open_all(false);
};

// Creates the tree structure
jstree_construtor.prototype.add_treenode = function(pNode){
	var str = '';
	var n=0;
	if(this.config.in_order) n = pNode._ai;
	for (n; n<this.mynodes.length; n++){
		if(this.mynodes[n].pid == pNode.id){
			var cn = this.mynodes[n];
			cn._p = pNode;
			cn._ai = n;
			this.setCS(cn);
			if(cn._hc && !cn._isopen && this.config.use_cookies) cn._isopen = this.is_open(cn.id);
			if(!this.config.folder_links && cn._hc) cn.item_id = false;
			if(this.config.use_selection && cn.id == this.selected_node && !this.selected_found){
					cn._isselected = this.config.use_select_cookies ? true : false;
					// cn._isselected = true;
					//this.selected_node = n;
					this.selected_found = true;
			}
			str += this.node(cn, n);
			if(cn._linesub) break;
		}
	}
	return str;
};

// Creates the node icon, item_id and text
jstree_construtor.prototype.node = function(node, node_id){
	var str = '<div class="jstree_node">' + this.indent(node, node_id);
	var is_root = 0;
	var _hicon = '';
	var _cicon = '';

	// icone do root
	var _icon_root = jstree_icon_class(this.nid, jstree_list[this.nid].icon);
	if(_icon_root=='') _icon_root = 'jstree_icon_root';

	if(this.config.use_icons){
		if(!node.icon){			
			if(this.root.id == node.pid){
				node.icon = _icon_root;
			}else{
				if(node._hc){
					node.icon = 'jstree_node_folder_closed';
				}else{
					node.icon = 'jstree_node_page';
				}
			}
		}
		if(this.root.id == node.pid){
			node.icon = _icon_root;
			node.icon_open = _icon_root;
			is_root = 1;
		}
		/* icone */
		// aberto: icone de aberto SUBSTITUI o fechado (as regras de icone sao criadas
		// sob demanda e a ordem delas nao define qual das duas classes venceria)
		var _icon = node.icon;
		if(node._isopen && node.icon_open && node.icon_open!=node.icon) _icon = node.icon_open;
		_hicon += '<span class="jstree_icon ' + _icon + '" id="i' + this.sid + node_id + '"></span>';	
		_cicon += 'jstree_label_icon ' + _icon;
	}

	//str += _hicon;
	if(node.item_id){
		var _onclick = "";
		str += '<a id="s' + (this.sid) + node_id + '" class="'+_cicon+' ';
		str += ((this.config.use_selection && node._select) ? ((node._isselected ? 'node_selected' : 'node_unselected')) : 'node_unselected');
		str += '"';
		// str += ' href="javascript:jstree_onclick(';
		// str += this.nid;
		// str += ',';
		// str += "'";
		// str += node.item_id;
		// str += "'";
		// str += ');"';

		if(node.title) str += ' title="' + node.title + '"';
		if(this.config.use_selection && ((node._hc && this.config.folder_links) || !node._hc)){
			str += ' onclick="jstree_list[' + this.nid + '].itree.set_selected(' + this.nid + ', '+"'"+node.item_id+"'"+', ' + node_id + ');"';
			str += ' onmouseover="jstree_mouse_over(' + this.nid + ", '" + node.item_id + "'" + ', ' + node_id + ');"';
			str += ' onmouseout="jstree_mouse_out(' + this.nid + ", '" + node.item_id + "'" + ', ' + node_id + ');"';
		}
		str += '>';
		//str += _hicon;

	}else if((!this.config.folder_links || !node.item_id) && node._hc && node.pid != this.root.id){
		str += '<a href="javascript:jstree_list[' + this.nid + '].itree.open_me(' + node_id + ', true);" class="'+_cicon+' node_unselected" id="i' + this.sid + node_id + '">';
		//str += _hicon;
	}

	//if(is_root) str += '<a class="jstree_node_root">' + _hicon;
	//@if(is_root) str += '<a class="jstree_node_root jstree_label_icon">' + _hicon;
	//@str += '<span class="jstree_label">'+node.name+'</span>';

	if(is_root) str += '<a class="jstree_node_root">' + _hicon;
	str += node.name;
	if(is_root) str += '</a>';
	if(node.item_id || ((!this.config.folder_links || !node.item_id) && node._hc)) str += '</a>';
	str += '</div>';

	if(node._hc){
		var _cl = ((this.root.id == node.pid || node._isopen) ? 'clip_show' : 'clip_hide');
		str += '<div id="d' + this.sid + node_id;
		str += '" class="'+_cl+'">';
		//str += '" class="clip" style="display:';
		//str += ((this.root.id == node.pid || node._isopen) ? 'block' : 'none') + ';">';
		str += this.add_treenode(node);
		str += '</div>';
	}
	this.aIndent.pop();
	return str;
};


// Adds the empty and line icons
jstree_construtor.prototype.indent = function(node, node_id){
	var str = '';
	if(this.root.id != node.pid){
		for (var n=0; n<this.aIndent.length; n++){
			str += '<span onselectstart="return false" class="jstree_tp ';
			str += ( (this.aIndent[n] == 1 && this.config.use_lines) ? 'jstree_node_connect_line' : 'jstree_node_empty' );
			str += '" /></span>'+"\n";
		}
		(node._linesub) ? this.aIndent.push(0) : this.aIndent.push(1);
		if(node._hc){
			str += '<span onselectstart="return false" onclick="jstree_list['+this.nid+'].itree.open_me('+node_id+', false);" ';
			str += 'id="j' + this.sid + node_id + '" class="jstree_tp ';
			if(!this.config.use_lines){
				str += (node._isopen) ? 'jstree_node_nolines_minus' : 'jstree_node_nolines_plus';
			}else{
				if(node._isopen){
					if(node._linesub && this.config.use_lines){
						str += 'jstree_node_bottom_minus';
					}else{
						str += 'jstree_node_middle_minus';
					}
				}else{
					if(node._linesub && this.config.use_lines){
						str += 'jstree_node_bottom_plus';
					}else{
						str += 'jstree_node_plus';
					}
				}
			}
			str += '"></span>'+"\n";
		}else{
			str += '<span onselectstart="return false" class="jstree_tp ';
			if(this.config.use_lines){
				if(node._linesub){
					str += 'jstree_node_bottom_join';
				}else{
					str += 'jstree_node_join';
				}
			}else{
				str += 'jstree_node_empty';
			}
			str += '"></span>';
		}
	}
	return str;
};

// Checks if a node has any children and if it is the last sibling
jstree_construtor.prototype.setCS = function(node){
	var lastId;
	for (var n=0; n<this.mynodes.length; n++){
		if(this.mynodes[n].pid == node.id) node._hc = true;
		if(this.mynodes[n].pid == node.pid) lastId = this.mynodes[n].id;
	}
	if(lastId==node.id) node._linesub = true;
};

// Returns the selected node
jstree_construtor.prototype.get_selected = function(){
	var sn = this.get_cookie('cs' + this.sid);
	return (sn) ? sn : false;
};

// Highlights the selected node
jstree_construtor.prototype.set_selected = function(_nid, _objid, node_id){

	// Acionar evento onclick
	jstree_onclick(_nid, _objid);

	//stdlib.logit("set_selected() node_id="+node_id+" BEGIN");
	if(!this.config.use_selection){
		//stdlib.logit("set_selected() node_id="+node_id+" use_selection disabled");
		return;
	}
	var _node = this.mynodes[node_id];
	if(!_node._select){
		//stdlib.logit("set_selected() node_id="+node_id+" _select disabled");
		return;
	}
	if(_node._hc && !this.config.folder_links){
		//stdlib.logit("set_selected() node_id="+node_id+" _hc enabled and folder_links disabled");
		return;
	}
	//stdlib.logit("set_selected() node_id="+node_id+" this.selected_node="+this.selected_node);
	if(this.selected_node != node_id){
		var _domid = '';
		var _dom;
		var _bolv = 0;
		if(this.selected_node || this.selected_node==0){
			_domid = "s" + this.sid + this.selected_node;
			// stdlib.delcss(_domid, 'node_selected');
			// stdlib.delcss(_domid, 'node_unselected');
			stdlib.ifcsshave(_domid, false, 'node_selected', 'node_unselected');
		}
		_domid = "s" + this.sid + node_id;
		// stdlib.delcss(_domid, 'node_unselected');
		// stdlib.addcss(_domid, 'node_selected');
		stdlib.ifcsshave(_domid, true, 'node_selected', 'node_unselected');
		this.selected_node = node_id;
		/*
		eNew = document.getElementById();
		eNew.className = "node_selected";
		
		*/
		if(this.config.use_cookies){
			this.setCookie('cs' + this.sid, _node.node_id);
		}
	}
	//stdlib.logit("set_selected() node_id="+node_id+" END");
};

// Toggle Open or close
jstree_construtor.prototype.open_me = function(id, _infolder){
	var cn = this.mynodes[id];
	var _nid = this.nid;
	var _item_id = cn._item_id;

	// evento onfolderclick
	var _continue = true;
	if(_infolder) _continue =jstree_onfolderclick(_nid, _item_id);
	if(!_continue) return;

	this.node_status(!cn._isopen, id, cn._linesub);
	cn._isopen = !cn._isopen;
	if(this.config.closeSameLevel) this.closeLevel(cn);
	if(this.config.use_cookies) this.update_cookie();

};

// Open or close all nodes
jstree_construtor.prototype.do_open_all = function(status){
	for (var n=0; n<this.mynodes.length; n++){
		if(this.mynodes[n]._hc && this.mynodes[n].pid != this.root.id){
			this.node_status(status, n, this.mynodes[n]._linesub);
			this.mynodes[n]._isopen = status;
		}
	}
	if(this.config.use_cookies) this.update_cookie();
};

// Opens the tree to a specific node
jstree_construtor.prototype.open_to = function(nId, bSelect, bFirst){
	if(!bFirst){
		for (var n=0; n<this.mynodes.length; n++){
			if(this.mynodes[n].id == nId){
				nId=n;
				break;
			}
		}
	}
	var cn=this.mynodes[nId];
	if(cn.pid==this.root.id || !cn._p) return;
	cn._isopen = true;
	cn._isselected = bSelect;
	if(this.completed && cn._hc) this.node_status(true, cn._ai, cn._linesub);
	if(this.completed && bSelect) this.set_selected(this.nid, 0, cn._ai);
	else if(bSelect) this._sn=cn._ai;
	this.open_to(cn._p._ai, false, true);
};

// Closes all nodes on the same level as certain node
jstree_construtor.prototype.closeLevel = function(node){
	for (var n=0; n<this.mynodes.length; n++){
		if(this.mynodes[n].pid == node.pid && this.mynodes[n].id != node.id && this.mynodes[n]._hc){
			this.node_status(false, n, this.mynodes[n]._linesub);
			this.mynodes[n]._isopen = false;
			this.close_all_children(this.mynodes[n]);
		}
	}
}

// Closes all children of a node
jstree_construtor.prototype.close_all_children = function(node){
	for (var n=0; n<this.mynodes.length; n++){
		if(this.mynodes[n].pid == node.id && this.mynodes[n]._hc){
			if(this.mynodes[n]._isopen) this.node_status(false, n, this.mynodes[n]._linesub);
			this.mynodes[n]._isopen = false;
			this.close_all_children(this.mynodes[n]);
		}
	}
}

// Change the status of a node(open or closed)
jstree_construtor.prototype.node_status = function(status, id, bottom){
	eDiv	= document.getElementById('d' + this.sid + id);
	eJoin	= document.getElementById('j' + this.sid + id);
	if(this.config.use_icons){
		eIcon	= document.getElementById('i' + this.sid + id);
		/* alterar icone */
		var _icon = this.mynodes[id].icon;
		if(status && this.mynodes[id].icon_open && this.mynodes[id].icon_open!=this.mynodes[id].icon) _icon = this.mynodes[id].icon_open;
		//eIcon.className = 'jstree_icon '+_icon;
		eIcon.className = 'jstree_label_icon '+_icon;
	}

	_class = '';
	if(this.config.use_lines){
		if(status){
			if(bottom){
				_class = 'jstree_node_bottom_minus';
			}else{
				_class = 'jstree_node_middle_minus';
			}
		}else{
			if(bottom){
				_class = 'jstree_node_bottom_plus';
			}else{
				_class = 'jstree_node_plus';
			}
		}
	}else{
		if(status){
			_class = 'jstree_node_nolines_minus';
		}else{
			_class = 'jstree_node_nolines_plus';
		}
	}
	eJoin.className = "jstree_tp "+_class;
	//eDiv.style.display = (status) ? 'block': 'none';
	eDiv.className = (status) ? 'clip_show': 'clip_hide';
};

// [Cookie] Clears a cookie
jstree_construtor.prototype.clear_cookie = function(){
	var now = new Date();
	var yesterday = new Date(now.getTime() - (1000 * 60 * 60 * 24));
	this.setCookie('co'+this.sid, 'cookieValue', yesterday);
	this.setCookie('cs'+this.sid, 'cookieValue', yesterday);
};

// [Cookie] Sets value in a cookie
jstree_construtor.prototype.setCookie = function(cookieName, cookieValue, expires, path, domain, secure){
	var _cookie = escape(cookieName) + '=' + escape(cookieValue);
	_cookie += (expires ? '; expires=' + expires.toGMTString() : '');
	_cookie += (path ? '; path=' + path : '');
	_cookie += (domain ? '; domain=' + domain : '');
	_cookie += (secure ? '; secure' : '');
	document.cookie = _cookie;
};

// [Cookie] Gets a value from a cookie
jstree_construtor.prototype.get_cookie = function(cookieName){
	var cookieValue = '';
	var posName = document.cookie.indexOf(escape(cookieName) + '=');
	if(posName != -1){
		var posValue = posName + (escape(cookieName) + '=').length;
		var endPos = document.cookie.indexOf(';', posValue);
		if(endPos != -1){
			cookieValue = unescape(document.cookie.substring(posValue, endPos));
		}else{
			cookieValue = unescape(document.cookie.substring(posValue));
		}
	}
	return (cookieValue);
};

// [Cookie] Returns ids of open nodes as a string
jstree_construtor.prototype.update_cookie = function(){
	var str = '';
	for (var n=0; n<this.mynodes.length; n++){
		if(this.mynodes[n]._isopen && this.mynodes[n].pid != this.root.id){
			if(str) str += '.';
			str += this.mynodes[n].id;
		}
	}
	this.setCookie('co' + this.sid, str);
};

// [Cookie] Checks if a node id is in a cookie
jstree_construtor.prototype.is_open = function(id){
	var aOpen = this.get_cookie('co' + this.sid).split('.');
	for (var n=0; n<aOpen.length; n++) if(aOpen[n] == id) return true;
	return false;
};

// If Push and pop is not implemented by the browser
if(!Array.prototype.push){
	Array.prototype.push = function array_push(){
		for(var i=0;i<arguments.length;i++){
			this[this.length]=arguments[i];
		}
		return this.length;
	}
};
if(!Array.prototype.pop){
	Array.prototype.pop = function array_pop(){
		lastElement = this[this.length-1];
		this.length = Math.max(this.length-1,0);
		return lastElement;
	}
};