import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../store/features/search.slice";

const Tabs = () => {
  const tabs = ["Photos", "Videos", "GIFs"];

  const dispatch = useDispatch()
  const activeTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className="w-full mt-4">
      <div className="flex gap-3 overflow-x-auto sm:justify-center">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => dispatch(setActiveTab(tab))}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition 
              active:scale-[0.95]
            ${
              (activeTab===tab?"bg-blue-700 ":"bg-zinc-500")
              }
              `}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Tabs;
