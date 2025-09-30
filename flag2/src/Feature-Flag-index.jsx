import { useContext } from "react";
import { FeatureFlagsContext } from "./context";
import Accordian from "./accordian/index";

export default function FeatureFlags() {
  const { loading, enabledFlags } = useContext(FeatureFlagsContext);

  const componentsToRender = [
    {
      key: "showAccordian",
      component: <Accordian />,
    },
  ];

  function checkEnabledFlags(getCurrentKey) {
    return enabledFlags[getCurrentKey];
  }

  if (loading) return <h1>Loading data ! Please wait</h1>;

  return (
    <div >
      <h1 className="flag">Feature Flags</h1>
      <h2 className="hello">These feature flags are setting components to either <b className="flag">'True' or 'False'</b>. The below component (Accordian menu) is set now to <b className="flag">'True'</b>, so that this component is to be shown. If another component is added and is set to <b className="flag">'False'</b>, it won't be shown.</h2>
      {componentsToRender.map((componentItem) =>
        checkEnabledFlags(componentItem.key) ? componentItem.component : null
      )}
    </div>
  );
}