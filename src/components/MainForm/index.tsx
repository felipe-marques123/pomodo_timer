import { useRef } from "react";
import { PlayCircleIcon, StopCircleIcon } from "lucide-react";
import { showMessage } from "../../adapters/showMessage";
import type { TaskModel } from "../../models/TaskModel";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";
import { TaskActionTypes } from "../../contexts/TaskContext/taskActions";

import { DefaultInput } from "../../components/DefaultInput";
import { Cycles } from "../../components/Cycles";
import { DefaultButton } from "../../components/DefaultButton";
import { Tips } from "../Tips";

import styles from "./styles.module.css";

export function MainForm() {
  const { state, dispatch } = useTaskContext();

  const taskNameInput = useRef<HTMLInputElement>(null);
  const lastTaskName = state.tasks[state.tasks.length - 1]?.name;

  // Ciclos
  const nextCycle = getNextCycle(state.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle);

  function handleCreatenewTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    showMessage.dismiss();

    if (taskNameInput.current === null) return;

    const taskName = taskNameInput.current.value;

    if (!taskName) {
      showMessage.warn("Digite o nome da tarefa!");
      return;
    }

    const newTask: TaskModel = {
      id: Date.now().toString(),
      name: taskName,
      duration: state.config[nextCycleType],
      startDate: Date.now(),
      completeDate: null,
      interruptDate: null,
      type: nextCycleType,
    };

    dispatch({ type: TaskActionTypes.START_TASK, payload: newTask });

    showMessage.success("Tarefa iniciada!");
  }

  function handleInterruptTask() {
    showMessage.dismiss();
    showMessage.warn("Tarefa interrompida!");
    dispatch({ type: TaskActionTypes.INTERTUPT_TASK });
  }

  return (
    <form className={styles.form} action="" onSubmit={handleCreatenewTask}>
      <div className={styles.formRow}>
        <DefaultInput
          id="inputTask"
          labelText="task"
          type="text"
          placeholder="Digite algo"
          ref={taskNameInput}
          disabled={!!state.activeTask}
          defaultValue={lastTaskName}
        />
      </div>
      <div className={styles.formRow}>
        <Tips />
      </div>
      {state.currentCycle > 0 && (
        <div className={styles.formRow}>
          <Cycles />
        </div>
      )}
      <div className={styles.formRow}>
        {!state.activeTask ? (
          <DefaultButton
            icon={<PlayCircleIcon />}
            type="submit"
            color="green"
            aria-label="Botão de iniciar tarefa"
            title="Botão de iniciar tarefa"
            key="submit_button"
          />
        ) : (
          <DefaultButton
            icon={<StopCircleIcon />}
            type="button"
            color="red"
            aria-label="Botão de interromper tarefa"
            title="Botão de interromper tarefa"
            onClick={handleInterruptTask}
            key="interrupt_button"
          />
        )}
      </div>
    </form>
  );
}
