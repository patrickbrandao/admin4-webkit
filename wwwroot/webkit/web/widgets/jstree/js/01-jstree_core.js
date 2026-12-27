

// Tree object
function jstree_construtor(nid) {

	this.nid = nid;
	this.sid = jstree_list[nid].sid;
	this.config = {
		folder_links		: false,
		use_selection		: jstree_list[nid].use_selection,
		use_cookies			: true,
		use_select_cookies	: false,
		use_lines			: true,
		use_icons			: true,
		use_statustext		: true,
		close_samelevel		: false,
		in_order			: false
	};

	this.mynodes = [];
	this.aIndent = [];
	this.root = {id:-1};
	this.selected_node = false;
	this.selected_found = false;
	this.completed = false;
};

