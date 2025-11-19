import { Button, ButtonGroup } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Minus, Plus } from "lucide-react";
import { useMainStore } from "../../store/useMainStore";
import { useShallow } from "zustand/shallow";



function CountTests() {

  const { plusFn, minusFn, countValue, resetFn, getBy100 } = useMainStore(
    useShallow((state) => ({
      countValue: state.count,
      plusFn: state.inc,
      minusFn: state.dec,
      resetFn: state.reset,
      getBy100: state.getCountBy100()
    }))
  )


  return (
    <div className="flex gap-4 items-center">
      <Button isIconOnly onClick={minusFn}>
        <Minus />
      </Button>
      <Chip onClose={resetFn} color="primary">
        {countValue}
      </Chip>
      <Button isIconOnly onClick={plusFn}>
        <Plus />
      </Button>

      <div>{getBy100}</div>
    </div>
  )
}

export default CountTests
