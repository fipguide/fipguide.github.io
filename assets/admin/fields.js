import { React, getFieldType, registerFieldType } from "@sveltia/cms";

var h = React.createElement;

var SelectControl = getFieldType("select").control;

function FipValiditySelectControl(props) {
  var groups = props.entry ? props.entry.getIn(["data", "groups"]) : null;
  groups = groups && typeof groups.toJS === "function" ? groups.toJS() : [];
  var groupType = props.field ? props.field.get("group_type") : null;

  var options = groups
    .filter(function (group) {
      return (
        !!group.id && (!groupType || !group.type || group.type === groupType)
      );
    })
    .map(function (group) {
      return { label: group.id, value: group.id };
    });

  return h(SelectControl, {
    field: { name: props.field.get("name"), options },
    value: props.value,
    forID: props.forID,
    onChange: props.onChange,
  });
}

registerFieldType(
  "fip-validity-select",
  FipValiditySelectControl,
  FipValiditySelectControl,
);

var NumberControl = getFieldType("number").control;

function CmsNumberWithUsageControl(props) {
  var field = props.field;
  var template = field.get("template");
  var value = props.value;

  var text = template.replace(/\{value\}/g, String(value ?? ""));

  return h(
    "div",
    {},
    h(NumberControl, {
      field: { name: field.get("name") },
      value: value,
      forID: props.forID,
      onChange: props.onChange,
    }),
    h("p", { className: "o-cms-display__info" }, text),
  );
}

registerFieldType(
  "cms-number-with-usage",
  CmsNumberWithUsageControl,
  CmsNumberWithUsageControl,
);
