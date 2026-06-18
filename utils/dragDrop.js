class DragDrop {
    constructor(page){
        this.page = page;
        this.draggable = page.locator("#draggable");
        this.droppable = page.locator("#droppable");
    }

    async performDragDrop(){
        await this.draggable.waitFor();
        await this.droppable.waitFor();
        await this.draggable.dragTo(this.droppable);


    }
}
module.exports = {DragDrop}