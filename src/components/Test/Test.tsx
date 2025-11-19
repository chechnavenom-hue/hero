import { Button, ButtonGroup } from "@heroui/button";

function Test({ disableBtn }: { disableBtn: boolean }) {

    return (
        <div className="flex gap-4 items-center">
            <Button className="bg-linear-to-tr from-pink-500 to-yellow-500 text-white shadow-lg" size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button isDisabled={disableBtn} size="lg">Large</Button>
        </div>
    )
}

export default Test
