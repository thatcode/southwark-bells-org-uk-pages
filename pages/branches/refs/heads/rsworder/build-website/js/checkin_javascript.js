var current_users = {};
var api_base = "https://southwark-bells-functions.azurewebsites.net/api/";
var org_id = "something";

function update_message(text)
{
	if (text.length > 0)
	{
		new_para = $("<p></p>").text(text);
		new_id = "message-para-" + Math.random();
		new_para.attr("id", new_id);
		$("#message").append(new_para);
		setTimeout(clear_message(new_id), 15000);
	}
};

function clear_message(id)
{
	$("#" + id).hide();
};

function wake_up_db()
{
	$.ajax({
		url: api_base.concat("wake-db"),
		type: 'POST',
		success: function(result)
		{
			update_message("Database awake. Getting users.");
			get_users();
		},
		error: function(result)
		{
			setTimeout(wake_up_db(), 15000);
		}
	});
};

function wake_up_db_init()
{
	update_message("Waking up database...");
	wake_up_db();
};

function get_users()
{
	$.ajax({
		url: api_base.concat(org_id + "/get-users"),
		type: 'POST',
		success: function(result)
		{
			current_users = result;
			change_search();
		},
		error: function(result)
		{
			update_message("Failed to get users, retrying.")
			setTimeout(get_users(), 15000);
		}
	});
};

function change_search()
{
	if (current_users == {} || current_users["users"] == undefined)
	{
		get_users();
	}
	else
	{
		lg_block = "d-none d-lg-block ";
		time_sm_block = "d-none d-sm-block ";
		name_class = "col-7 col-sm-5 col-md-7 col-lg-2 p-1 border-top";
		button_class = "col-5 col-sm-3 col-md-2 p-1 border-top";
		time_class = "col-4 col-md-3 col-lg-2 p-1 border-top";

		show_checked_in = ($("select[name=\"check_in_out\"]").val() == "check_in");
		show_both = ($("select[name=\"check_in_out\"]").val() == "both");
		display_num = $("select[name=\"check_in_out_num\"]").val();

		$("#user-table").empty();

		$("#user-table").append("<div class=\"" + name_class + "\">Name</div>");
		$("#user-table").append("<div class=\"" + button_class + "\"></div>");
		if (show_checked_in || show_both)
		{
			$("#user-table").append("<div class=\"" + time_sm_block + time_class + "\">Check In Time</div>");
		}
		else
		{
			$("#user-table").append("<div class=\"" + time_sm_block + time_class + "\"></div>");
		}

		$("#user-table").append("<div class=\"" + lg_block + name_class + "\">Name</div>");
		$("#user-table").append("<div class=\"" + lg_block + button_class + "\"></div>");
		if (show_checked_in || show_both)
		{
			$("#user-table").append("<div class=\"" + lg_block + time_class + "\">Check In Time</div>");
		}
		else
		{
			$("#user-table").append("<div class=\"" + lg_block + time_class + "\"></div>");
		}

		re = new RegExp($("#user-search").val().split("").join(".*"), "i");

		for (let ii = 0; ii < current_users["users"].length; ii++)
		{
			user = current_users["users"][ii];

			if (!re.test(user["name"]))
			{
				continue;
			}

			if ((show_checked_in || show_both) && user["time_in"] != undefined)
			{
				date = new Date(user["time_in"]);
				$("#user-table").append("<div id=\"name-" + user["id"] + "\" class=\"" + name_class + "\">" + user["name"] + "</div>");
				$("#user-table").append("<div id=\"check-out-" + user["id"] + "\" class=\"" + button_class + "\"><button onclick=\"check_out('" + user["id"] + "');\">Check Out</button></div>");
				$("#user-table").append("<div id=\"time-" + user["id"] + "\" class=\"" + time_sm_block + time_class + "\">" + date.getDate() + "/" + date.getMonth() + "/" + date.getYear() + " " + date.getHours() + ":" + date.getMinutes() + "</div>");
				display_num -= 1;
			}

			if (((!show_checked_in) || show_both) && user["time_in"] == undefined)
			{
				$("#user-table").append("<div id=\"name-" + user["id"] + "\" class=\"" + name_class + "\">" + user["name"] + "</div>");
				$("#user-table").append("<div id=\"check-in-" + user["id"] + "\" class=\"" + button_class + "\"><button onclick=\"check_in('" + user["id"] + "');\">Check In</button></div>");
				$("#user-table").append("<div id=\"time-" + user["id"] + "\" class=\"" + time_sm_block + time_class + "\"></div>");
				display_num -= 1;
			}

			if (display_num == 0)
			{
				ii = current_users["users"].length;
			}
		}
	}
};

function check_in_new_user()
{
	$.ajax({
		url: api_base.concat(org_id + "/add-user"),
		type: 'POST',
		data: {
			name: $("#user-search").val()
		},
		dataType: "json",
		success: function(result)
		{
			update_message(result["message"]);
			$("#user-search").val("");
			check_in(result["id"]);
		},
		error: function(result)
		{
			update_message("Adding user failed.");
		}
	});
};

function check_in(id)
{
	$.ajax({
		url: api_base.concat(org_id + "/check-in"),
		type: 'POST',
		data: {
			user_id: id
		},
		dataType: "json",
		success: function(result)
		{
			update_message(result["message"]);
			get_users();
		},
		error: function(result)
		{
			update_message("Check in failed.");
		}
	});
};

function check_out(id)
{
	$.ajax({
		url: api_base.concat(org_id + "/check-out"),
		type: 'POST',
		data: {
			user_id: id
		},
		success: function(result)
		{
			update_message(result["message"]);
			get_users();
		},
		error: function(result)
		{
			update_message("Check out failed.");
		}
	});
};

wake_up_db_init();
